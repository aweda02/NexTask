import { useEffect, useState } from 'react';
import { FiEdit2, FiTrash2 } from 'react-icons/fi';
import { getData, saveData } from '../data/storage';
import { useFloatingButtonContext } from '../context/FloatingButtonContext.jsx';
import { useTaskContext } from '../context/TaskContext.jsx';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import '../App.css';

export function Alert({ message, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className='alert'>
      <div className='alert-content'>
        <span className='icon'>✓</span>
        <p>{message}</p>
      </div>

      <div className='progress'></div>
    </div>
  );
}

export function OpenMenu({ id }) {
  const { setopenDeletemodal, setMenu, setdeleteId, openDeletmodal, menu } =
    useFloatingButtonContext();
    const navigate = useNavigate();

  return (
    <div
      className='btn-OpenMenu'
    >
      <span></span>
      {/* <Link style={{ textDecoration: 'none' }} to={`/edittask/list/${id}`}> */}
        <p
        onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
       navigate(`/edittask/list/${id}`)
      }}
          className='edit-btn'
          style={{
            padding: '10px',
            fontSize: '18px',
          }}
        >
          <FiEdit2
            size={18}
            style={{
            opacity:'1'
            
          }}
          />
          Edit
        </p>
      {/* </Link> */}
      <p 
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          // alert(`i got clicked ${id}`)
          setMenu(!menu);
          setdeleteId(id);
          setopenDeletemodal(!openDeletmodal);
        }}
        className='delete-btn'
        style={{
          padding: ' 10px',
          fontSize: '18px',
        }}
      >
        <FiTrash2
          size={18}
          style={{
            color: '#fd0707',
            opacity:'1'
            
          }}
        />{' '}
        Delete
      </p>
    </div>
  );
}



export function DeleteModal({ id }) {
  // const [Data, setData] = useState(getData());
  const { Data, setData } = useTaskContext();

  function deleteList(id) {
    const updatedData = Data.filter((item) => item.id !== id);
    // saveData(updatedData);
    // setData(getData());
    setData(updatedData);
  }
  const { setopenDeletemodal, openDeletmodal, setMenu, setShowAlert } =
    useFloatingButtonContext();
  return (
    <>
      <section className='delete-modal'>
        <div className='delete-card'>
          <div className='del-article'>
            <FiTrash2 className='del-article-icon' size={36} />
            <h1>Delete this task?</h1>
            <p>This will permanently delete the task and cannot be undone</p>
          </div>

          <div className='del-btn-cont'>
            <button
              onClick={(e) => {
                setMenu(false);
                setopenDeletemodal(!openDeletmodal);
              }}
            >
              Cancel
            </button>
            <button
              id='del-btn'
              onClick={(e) => {
                setMenu(false);
                setShowAlert(true);
                setopenDeletemodal(!openDeletmodal);
                deleteList(id);
              }}
            >
              <FiTrash2 size={26} /> Delete
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
