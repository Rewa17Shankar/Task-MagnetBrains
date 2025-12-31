import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { taskService } from '../services/taskService';
import ConfirmDialog from '../components/ConfirmDialog';

const TaskDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  useEffect(() => {
    fetchTask();
  }, [id]);

  const fetchTask = async () => {
    try {
      const data = await taskService.getTask(id);
      setTask(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch task');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      await taskService.deleteTask(id);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete task');
      setShowDeleteDialog(false);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error || !task) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="card bg-red-50 border border-red-200">
          <p className="text-red-700">{error || 'Task not found'}</p>
        </div>
      </div>
    );
  }

  const priorityColors = {
    low: 'bg-green-100 text-green-800',
    medium: 'bg-yellow-100 text-yellow-800',
    high: 'bg-orange-100 text-orange-800',
    urgent: 'bg-red-100 text-red-800'
  };

  const statusColors = {
    pending: 'bg-gray-100 text-gray-800',
    'in-progress': 'bg-blue-100 text-blue-800',
    completed: 'bg-green-100 text-green-800'
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-6">
        <Link to="/dashboard" className="text-blue-600 hover:text-blue-700 flex items-center">
          ← Back to Dashboard
        </Link>
      </div>

      <div className="card">
        <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-4 md:mb-0">{task.title}</h1>
          <div className="flex flex-wrap gap-2">
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[task.status]}`}>
              {task.status}
            </span>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${priorityColors[task.priority]}`}>
              {task.priority}
            </span>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <h2 className="text-sm font-semibold text-gray-500 uppercase mb-2">Description</h2>
            <p className="text-gray-700 whitespace-pre-wrap">{task.description}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h2 className="text-sm font-semibold text-gray-500 uppercase mb-2">Due Date</h2>
              <p className="text-gray-700">{formatDate(task.dueDate)}</p>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-gray-500 uppercase mb-2">Assigned To</h2>
              <p className="text-gray-700">
                {task.assignedTo.name} ({task.assignedTo.email})
              </p>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-gray-500 uppercase mb-2">Created By</h2>
              <p className="text-gray-700">
                {task.createdBy.name} ({task.createdBy.email})
              </p>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-gray-500 uppercase mb-2">Created At</h2>
              <p className="text-gray-700">{formatDate(task.createdAt)}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mt-8 pt-6 border-t">
          <Link
            to={`/tasks/${task._id}/edit`}
            className="btn btn-primary"
          >
            Edit Task
          </Link>
          {user?.role === 'admin' && (
            <button
              onClick={() => setShowDeleteDialog(true)}
              className="btn btn-danger"
            >
              Delete Task
            </button>
          )}
        </div>
      </div>

      <ConfirmDialog
        isOpen={showDeleteDialog}
        title="Delete Task"
        message="Are you sure you want to delete this task? This action cannot be undone."
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteDialog(false)}
      />
    </div>
  );
};

export default TaskDetails;
