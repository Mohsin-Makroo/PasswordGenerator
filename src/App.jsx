import { useState, useCallback, useEffect, useRef } from "react";

function App() {
  const [len, setLen] = useState(8);
  const [num, setNum] = useState(false);
  const [char, setChar] = useState(false);
  const [password, setPassword] = useState("");
  const [state, setState] = useState("Copy");
  //useref
  const pwref = useRef(null);
  const pwGenerator = useCallback(() => {
    let pass = "";
    let str = "QWERTYUIOPASDFGHJKLZXCVBNMqwertyuiopasdfghjklzxcvbnm";
    if (num) str += "0123456789";
    if (char) str += "!@#$%^&*()_+-={}[]:;'<>,.?/`~";

    for (let i = 0; i < len; i++) {
      let random = Math.floor(Math.random() * str.length);
      pass += str.charAt(random);
    }
    setPassword(pass);
    setState("Copy");
  }, [len, num, char]);

  const copyPw = useCallback(() => {
    pwref.current?.select();
    pwref.current?.setSelectionRange(0, password.length);
    window.navigator.clipboard.writeText(password);
    setState("Copied");
  }, [password]);

  useEffect(() => {
    pwGenerator();
  }, [len, num, char, pwGenerator]);

  return (
    <div className="bg-gray-900 h-screen flex items-center justify-center">
      <div className="w-full max-w-md bg-gray-800 p-6 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-semibold text-center text-white mb-6">
          Password Generator
        </h1>

        {/* Password Box */}
        <div className="flex items-center shadow rounded-lg overflow-hidden mb-4 bg-gray-700">
          <input
            type="text"
            value={password}
            readOnly
            ref={pwref}
            className="w-full px-3 py-2 bg-gray-700 text-gray-100 outline-none"
          />
          <button
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 font-medium"
            onClick={copyPw}
          >
            {state}
          </button>
        </div>

        {/* Refresh Button */}
        <div className="flex justify-center mb-6">
          <button
            className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg font-medium"
            onClick={pwGenerator}
          >
            Refresh
          </button>
        </div>

        {/* Controls */}
        <div className="space-y-4 text-gray-200">
          <div className="flex items-center justify-between">
            <label className="font-medium">Length: {len}</label>
            <input
              type="range"
              min={6}
              max={20}
              value={len}
              onChange={(e) => setLen(Number(e.target.value))}
              className="cursor-pointer accent-indigo-600"
            />
          </div>

          <div className="flex items-center justify-between">
            <label className="font-medium">Include Numbers</label>
            <input
              type="checkbox"
              checked={num}
              onChange={() => setNum((prev) => !prev)}
              className="w-4 h-4 accent-indigo-600"
            />
          </div>

          <div className="flex items-center justify-between">
            <label className="font-medium">Include Symbols</label>
            <input
              type="checkbox"
              checked={char}
              onChange={() => setChar((prev) => !prev)}
              className="w-4 h-4 accent-indigo-600"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
