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
function OptionRow({ icon,right, title, value, dot ,layout}) {
  return (
    <>
    { layout === 'add' &&
    (<div className="option-row">
      <div className="option-left">
        {icon}
        <span>{title}</span>
      </div>

      <div className="option-right">
        {dot && <span className="dot"></span>}
        <span>{value}</span>
        {right &&(<FiChevronRight />)}
      </div>
    </div>)}
    {
      layout === 'detail' &&
    (<div className="dt-option-row">
      <div className="dt-option-left">
        {icon}
        <span>{title}</span>
      </div>

      <div className="dt-option-right">
        {dot && <span className="dot"></span>}
        <span>{value}</span>
        {right &&(<FiChevronRight />)}
      </div>
    </div>)
    }
    </>
  );
}
export default OptionRow