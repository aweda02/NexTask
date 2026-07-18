import  react from 'react'
import { CgShapeZigzag } from "react-icons/cg";
import "../App.css"

function StatCard(props){
  return <div className="stat-card">
      {props.icon}
     <h1> {props.count}</h1>
     <p>{props.description}</p>
     <p>{props.categories}</p>
     <CgShapeZigzag className="stat-card-zig" />
     </div>
}
export default StatCard;