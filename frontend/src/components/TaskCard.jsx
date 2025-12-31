import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  formatDate, 
  isTaskOverdue, 
  getPriorityColors, 
  getStatusColors 
} from '../utils/helpers';

const TaskCard = ({ task, onStatusChange, onPriorityChange }) => {
  const { user } = useAuth();
  
  const priorityColors = getPriorityColors(task.priority);
  const statusColors = getStatusColors(task.status);
  const overdue = isTaskOverdue(task.dueDate, task.status);

  return (
    <div className={`card border-l-4 ${priorityColors.bg} ${priorityColors.border} hover:shadow-lg transition-shadow`}>
      <div className="flex justify-between items-start mb-3">
        <Link to={`/tasks/${task._id}`} className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors">
            {task.title}
          </h3>
        </Link>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors.bg} ${statusColors.text}`}>
          {task.status}
        </span>
      </div>
      
      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{task.description}</p>
      
      <div className="flex flex-wrap gap-2 mb-4">
        <span className={`px-2 py-1 rounded text-xs font-medium ${priorityColors.bg} ${priorityColors.text}`}>
          {task.priority.toUpperCase()}
        </span>
        <span className={`px-2 py-1 rounded text-xs ${overdue ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-600'}`}>
          Due: {formatDate(task.dueDate)}
        </span>
      </div>
      
      {task.assignedTo && (
        <p className="text-sm text-gray-500 mb-4">
          Assigned to: <span className="font-medium">{task.assignedTo.name}</span>
        </p>
      )}
      
      <div className="flex flex-wrap gap-2">
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task._id, e.target.value)}
          className="text-xs px-3 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
        
        {(user?.role === 'admin' || task.assignedTo._id === user?._id) && (
          <select
            value={task.priority}
            onChange={(e) => onPriorityChange(task._id, e.target.value)}
            className="text-xs px-3 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
          </select>
        )}
        
        <Link
          to={`/tasks/${task._id}/edit`}
          className="text-xs btn btn-secondary"
        >
          Edit
        </Link>
      </div>
    </div>
  );
};

export default TaskCard;
