import "./MainDashboard.scss"

function MainDashboard({ boards }) {
  return (
    <div className="main-dashboard">
      <h2 className="title text-2xl font-bold mb-4">Моя доска</h2>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {boards.map((board) => (
          <div
            key={board.id}
            className="board bg-slate-800 p-4 border border-slate-700 rounded-xl hover:border-blue-500 hover:shadow"
          >
            <h3 className="text-lg font-semibold text-white">{board.title}</h3>
            <p className="text-gray-400">{board.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MainDashboard;
