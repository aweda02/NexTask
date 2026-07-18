import {
  FiX,
  FiCheck,
  FiRefreshCw,
  FiTag,
  FiChevronRight,
  FiHome,
  FiBook,
  FiUser,
  FiSettings,
  FiCalendar,
  FiBell,
  FiStar,
  FiHeart,
  FiBriefcase,
  FiCode,
  FiFolder,
  FiCamera,
  FiShoppingCart,
  FiMusic,
  FiCoffee,
  FiGift,
  FiGlobe,
  FiFlag,
  FiEdit,
  FiCheckSquare,
} from "react-icons/fi";
function OptionRow({ icon,right, title, value, dot }) {
  return (
    <div className="option-row">
      <div className="option-left">
        {icon}
        <span>{title}</span>
      </div>

      <div className="option-right">
        {dot && <span className="dot"></span>}
        <span>{value}</span>
        {right &&(<FiChevronRight />)}
      </div>
    </div>
  );
}
export default OptionRow