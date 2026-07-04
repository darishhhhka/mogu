import { Picture } from "../Picture/Picture";
import "./HomeCardCollabaration.scss";

export const HomeCardCollabaration = () => {
  const user = [
    {
      avatar: "/avatar1.svg",
      text: "А это вы",
    },
    {
      avatar: "/avatar2.png",
    },
    {
      avatar: "/avatar3.png",
      text: "Это ваш милейший коллега ",
    },
    {
      avatar: "/avatar4.png",
    },
  ];
  return (
    <div className="collabaration">
      <div className="collabaration__title">Совместная работа</div>
      <div className="collabaration__content">
        {user.map((u, index) => (
          <div
            className={`collabaration__avatar ${index !== 0 && "collabaration__avatar_left"}`}
          >
            <img src={u.avatar} />
            {u.text && <span className="collabaration__mess">{u.text}</span>}
          </div>
        ))}
      </div>
    </div>
  );
};
