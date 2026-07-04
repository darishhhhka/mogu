import { BurgerMenu } from "../BurgerMenu/BurgerMenu";
import { Button } from "../Button/Button";
import { Navbar } from "../Navbar/Navbar";
import { Picture } from "../Picture/Picture";
import "./Header.scss";

export const Header = () => {
  return (
    <header className="header">
      <div className="header__nav">
        <Picture imgAttr={{ src: "/logo.svg", alt: "logo" }} />
        <Navbar />
      </div>
      <Button
        color="black"
        size="md"
        borderRadius="lg"
        className="header__button"
      >
        Войти
      </Button>
      <BurgerMenu />
    </header>
  );
};
