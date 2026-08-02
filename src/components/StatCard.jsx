import  react from 'react'
import { CgShapeZigzag } from "react-icons/cg";
import "../App.css"

function StatCard(props) {
  // var lpwidth = window.innerWidth >= 726;
  // var ismobile = window.innerWidth < 726;
  return <div className="stat-card">
    <div>{props.icon}</div>
    <div className="stat-card-artcle">
      <p>{props.description}</p>
     <h1> {props.count}</h1>
      <p>{props.description}</p>
     <p>{props.categories} </p>
     <p>{props.categories} <CgShapeZigzag className="stat-card-zig" /></p>
      <CgShapeZigzag className="stat-card-zig stat-none" />
    </div>
     </div>
}
export default StatCard;