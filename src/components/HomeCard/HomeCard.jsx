import { Button } from "../Button/Button";
import { HomeCardCollabaration } from "../HomeCardCollabaration/HomeCardCollabaration";
import "./HomeCard.scss";

export const HomeCard = () => {
  const badges = [
    {
      text: "Бесплатно",
    },
    {
      text: "Без привязки карты",
    },
    {
      text: "2000+ пользователей",
    },
  ];
  return (
    <section className="home-card">
      <div className="home-card__info">
        <h1 className="home-card__title">Таск-трекер для креативных команд</h1>
        <p className="home-card__subtitle">
          Создавайте доски, приглашайте коллег и партнеров, работайте совместно
          над задачами!
        </p>
        <div className="home-card__badges">
          {badges.map((b, index) => (
            <div className="home-card__badge" key={`badges-${index}`}>
              {b.text}
            </div>
          ))}
        </div>

        <form className="home-card__form">
          <input
            className="home-card__input"
            placeholder="Электронная почта"
            name="email"
            type="text"
          />
          <Button color="blue" size="lg" borderRadius="md">
            Начать <span className="home-card__arrow-btn">&#8594;</span>
          </Button>
        </form>
      </div>
      <HomeCardCollabaration />
    </section>
  );
};
