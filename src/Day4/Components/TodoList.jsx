import { useRef } from "react";
import { useTodo } from "../CoustomHook/UseTodo";
import { CheckCircle, TrashIcon } from "lucide-react";

export const Todo = () => {
  const {
    Toggletodo,
    addTodo,
    deleteTodo,
    setFilter,
    todos,
    filter,
    ActiveCount,
    totalCount,
    CompletedCount,
  } = useTodo();
  const inputref = useRef();

  const handleAddTodo = () => {
    addTodo(inputref.current.value);
    inputref.current.value = "";
  };

  const inputButtonStyle =
    "h-12 rounded-lg cursor-pointer bg-purple-600 hover:bg-purple-600 text-white px-4 py-2 shadow-lg shadow-purple-300 hover:shadow-purple-600 transition";
  const filterButtonStyle =
    " rounded-xl cursor-pointer px-4 py-2 focus-within:bg-purple-600 focus-within:text-white text-bold shadow-md shadow-purple-500 hover:shadow-blue-600 transition ";
  const TodoStyle =
    "flex flex-col sm:flex-row mt-3 bg-gray-200 rounded-lg w-full sm:w-[630px]  border-b-4 border-purple-400 ";

  return (
    <div className="flex flex-col justify-center items-center p-4 sm:p-6 md:p-8 bg-gray-200 w-full max-w-[700px] px-6 rounded-lg  ">
      <div className="w-full max-w-[700px]">
        <div className="flex flex-wrap items-center gap-3 justify-center w-full mb-6">
          <input
            type="text"
            ref={inputref}
            className="w-full sm:w-[550px] h-12 rounded-lg p-3 border border-gray-300 focus:outline-purple-600 hover:border-purple-600 shadow-md shadow-purple-300 hover:shadow-purple-600 transition"
          />
          <button onClick={handleAddTodo} className={inputButtonStyle}>
            Add+
          </button>
        </div>

        <div className=" gap-3 mb-3 flex justify-around  items-center p-3 rounded-md shadow-md shadow-blue-500 hover:shadow-blue-600">
          <button
            onClick={() => {
              setFilter("all");
            }}
            className={filterButtonStyle}
          >
            {" "}
            All
            <span className="px-2 py-1 text-sm font-semibold bg-purple-100 text-purple-700 rounded-full ml-2">
              {totalCount}
            </span>
          </button>
          <button
            onClick={() => {
              setFilter("active");
            }}
            className={filterButtonStyle}
          >
            Active
            <span className="px-2 py-1 text-sm font-semibold bg-purple-100 text-purple-700 rounded-full ml-2">
              {ActiveCount}
            </span>
          </button>
          <button
            onClick={() => {
              setFilter("completed");
            }}
            className={filterButtonStyle}
          >
            Completed
            <span className="px-2 py-1 text-sm font-semibold bg-purple-100 text-purple-700 rounded-full ml-2">
              {CompletedCount}
            </span>
          </button>
        </div>
        <div className="w-full flex flex-col items-center max-h-[400px] overflow-y-auto scrollbar-thin scrollbar-thumb-purple-400 scrollbar-track-purple-100 ">
          {todos.length === 0 ? (
            <div className="mt-6 w-full bg-purple-50 border-l-4 border-purple-400 p-6 rounded-md shadow-md flex items-center gap-4 ">
              <span className="text-yellow-600 text-4xl">📝</span>
              <p className="text-yellow-800 text-lg italic">
                {filter !== "all"
                  ? "No todos in this category. Time to get productive!"
                  : "Your notepad is empty. Add something to get started!"}
              </p>
            </div>
          ) : (
            todos.map((todo) => (
              <div key={todo.id} className={TodoStyle}>
                <span
                  onClick={() => {
                    Toggletodo(todo.id);
                  }}
                  className={`self-center  rounded-full cursor-pointer ${
                    todo.completed
                      ? "bg-green-300 hover:bg-green-400"
                      : "hover:bg-green-200"
                  }`}
                >
                  <CheckCircle
                    className={`${
                      todo.completed
                        ? "bg-blue-500 hover:bg-blue-600 text-white"
                        : "hover:bg-blue-600 hover:text-white bg-gray-200 text-blue-500"
                    } rounded-full`}
                  />
                </span>
                <p
                  className={`grow px-3 py-2 text-lg sm:text-xl ${
                    todo.completed ? "line-through text-gray-500" : ""
                  }`}
                >
                  {todo.title}
                </p>
                <span
                  onClick={() => {
                    deleteTodo(todo.id);
                  }}
                  className="self-center p-2 rounded-full cursor-pointer transition hover:bg-purple-200 cursor-pointer"
                >
                  <TrashIcon className="text-purple-600 hover:text-purple-700 transition" />
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
