import { useEffect, useState } from 'react';
import CurrentUserContext from '../contexts/CurrentUserContext';
import type {
  AvatarFormData,
  CardData,
  CardFormData,
  PopupConfig,
  ProfileFormData,
  UserData,
} from '../types/types.ts';
import api from '../utils/api.ts';
import Footer from './Footer/Footer';
import Header from './Header/Header';
import Main from './Main/Main';
import RemoveCard from './Main/Popup/RemoveCard/RemoveCard';

function App(): React.JSX.Element {
  const [currentUser, setCurrentUser] = useState<UserData | null>(null);
  const [cards, setCards] = useState<CardData[]>([]);
  const [popup, setPopup] = useState<PopupConfig | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    async function loadInitialData(): Promise<void> {
      try {
        const [userData, initialCards] = await Promise.all([
          api.getUserInfo(),
          api.getInitialCards(),
        ]);

        setCurrentUser(userData);
        setCards(initialCards);
      } catch (error: unknown) {
        console.error(error);
      }
    }

    void loadInitialData();
  }, []);

  function handleOpenPopup(popup: PopupConfig): void {
    setPopup(popup);
  }

  function handleClosePopup(): void {
    setPopup(null);
  }

  async function handleCardLike(card: CardData): Promise<void> {
    const isLiked = card.isLiked;

    setIsLoading(true);
    try {
      const apiCall = isLiked
        ? api.removeLike(card._id)
        : api.addLike(card._id);
      const newCard = await apiCall;

      setCards((state) =>
        state.map((currentCard) =>
          currentCard._id === card._id ? newCard : currentCard,
        ),
      );
    } catch (error: unknown) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }

  function handleCardDelete(card: CardData): void {
    setPopup({
      title: '¿Estás seguro/a?',
      children: <RemoveCard card={card} />,
    });
  }

  async function handleConfirmCardDelete(card: CardData): Promise<void> {
    setIsLoading(true);
    try {
      await api.deleteCard(card._id);
      setCards((state) =>
        state.filter((currentCard) => currentCard._id !== card._id),
      );
      setPopup(null);
    } catch (error: unknown) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleUpdateUser(data: ProfileFormData): Promise<void> {
    setIsLoading(true);
    try {
      const updatedUser = await api.updateUserInfo(data);
      setCurrentUser(updatedUser);
      setPopup(null);
    } catch (error: unknown) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleUpdateAvatar(data: AvatarFormData): Promise<void> {
    setIsLoading(true);
    try {
      const updatedUser = await api.updateAvatar(data);
      setCurrentUser(updatedUser);
      setPopup(null);
    } catch (error: unknown) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleAddPlaceSubmit(data: CardFormData): Promise<void> {
    setIsLoading(true);
    try {
      const newCard = await api.addCard(data);
      setCards((state) => [newCard, ...state]);
      setPopup(null);
    } catch (error: unknown) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <CurrentUserContext.Provider
      value={{
        currentUser,
        isLoading,
        handleUpdateUser,
        handleUpdateAvatar,
        handleAddPlaceSubmit,
        handleConfirmCardDelete,
      }}
    >
      <div className='page'>
        <div className='page__content'>
          <Header />
          <Main
            cards={cards}
            handleOpenPopup={handleOpenPopup}
            handleClosePopup={handleClosePopup}
            handleCardLike={handleCardLike}
            handleCardDelete={handleCardDelete}
            popup={popup}
          />
          <Footer />
        </div>
      </div>
    </CurrentUserContext.Provider>
  );
}

export default App;
