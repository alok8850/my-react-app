// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <h1>Hello, World! welcome to my app  made by me</h1>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.tsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }


// // export default App // for export default app use code import App from './App.tsx'

// export { App }  // Named export instead . for export { App } use code import { App } from './App.tsx'


// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   // 1st useState: Counter (you have this)
//   const [count, setCount] = useState(0)
  
//   // 2nd useState: Name input
//   const [name, setName] = useState('')
  
//   // 3rd useState: List of items
//   const [items, setItems] = useState<string[]>([])

//   const addItem = () => {
//     if (name.trim()) { // name.trim() to avoid adding empty names
//       setItems([...items, `${name}-${count}`]) // ...items to keep existing items
//       setName('')
//     }
//   }

//   return (
//     <>
//       <div>
//         <h1>Hello {name || 'World'}! My counter: {count}</h1>
        
//         <div>
//           <input 
//             value={name}
//             onChange={(e) => setName(e.target.value)}  // e.target.value is to get the current input value
//             placeholder="Enter name"
//           />
//           <button onClick={addItem}>Add Item</button>
//         </div>

//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>

//       {/* List Display */}
//       <div className="card">
//         <h2>Your Items:</h2>
//         {items.length === 0 ? (
//           <p>No items yet</p>
//         ) : (
//           <ul>
//             {items.map((item, index) => (
//               <li key={index}>{item}</li>
//             ))}
//           </ul>
//         )}
//         <button onClick={() => setCount(count + 1)}>
//           count is {count}
//         </button>
//       </div>
//     </>
//   )
// }

// export default App;






// import { useState, useEffect } from "react";

// function Counter() {
//   // useState creates a state variable "count" and a function "setCount" to update it.
//   // Here, count starts from 0 and React will re-render the component whenever setCount is called.
//   const [count, setCount] = useState<number>(0);

//   // useEffect runs after every render when "count" changes (because [count] is in the dependency array).
//   // Here, it is used to perform a side effect: logging the latest count to the console.
//   useEffect(() => {
//     console.log("Count changed:", count);
//   }, [count]);

//   return (
//     <div>
//       <h2>Count is: {count}</h2>
//       {/* onClick calls setCount to increase the count by 1, which triggers a re-render */}
//       <button onClick={() => setCount(count + 1)}>Increase</button>
//     </div>
//   );
// }

// export default Counter;


// function App() {
//   return (
//     <div>
//       {/* Shows which OS / device type the browser is running on */}
//       <h1>Platform: {navigator.platform}</h1>

//       {/* Shows the browser's preferred language (like en-US, hi-IN) */}
//       <h1>Language: {navigator.language}</h1>

//       {/* Tells if user has enabled “Do Not Track” in browser settings */}
//       <h1>Do Not Track: {navigator.doNotTrack}</h1>

//       {/* Full browser + device info string (browser name, version, OS, etc.) */}
//       <h1>User Agent: {navigator.userAgent}</h1>

//       {/* Shows if the browser is currently online or offline */}
//       <h1>Online: {navigator.onLine ? "Yes" : "No"}</h1>
//     </div>
//   );
// }

// export default App;


// function App() {
//   return (
//     // Outer container for the whole screen
//     // min-h-screen  -> height at least equal to full viewport height
//     // flex          -> make this a flexbox container
//     // items-center  -> vertically center children in the flex container
//     // justify-center-> horizontally center children
//     // bg-gray-500   -> set background color to gray (500 shade)
//     <div className="min-h-screen flex items-center justify-center bg-gray-500">
//       {/* Inner card container */}+
//       {/* max-w-sm -> maximum width = small (fixed width card)
//           w-full  -> take full available width up to max-w-sm
//           mx-auto -> center horizontally if there is extra width
//           bg-white -> white background for the card
//           rounded-xl -> extra large rounded corners
//           shadow-md  -> medium drop shadow under the card
//           overflow-hidden -> hide content that goes outside rounded corners
//           p-6 -> padding on all sides (space inside card) */}
//       <div className="max-w-sm w-full mx-auto bg-white rounded-xl shadow-md overflow-hidden p-6">
//         {/* Heading text */}
//         {/* text-2xl    -> font size: 2xl (bigger heading)
//             font-bold  -> bold text
//             text-gray-900 -> very dark gray text color (almost black) */}
//         <h2 className="text-2xl font-bold text-gray-900">Tailwind CSS</h2>

//         {/* Paragraph text */}
//         {/* text-gray-500 -> medium gray text
//             mt-2          -> margin-top: small space above the paragraph */}
//         <p className="text-gray-500 mt-2">
//           Learning how to build rapid UI components without leaving my HTML.
//         </p>

//         {/* Button styling */}
//         {/* mt-4           -> margin-top: space above the button
//             bg-indigo-600 -> background color: indigo shade 600
//             text-white    -> white text color
//             px-4          -> padding-left & padding-right
//             py-2          -> padding-top & padding-bottom
//             rounded-lg    -> large rounded corners on the button
//             hover:bg-indigo-700 -> on hover, background becomes darker indigo
//             transition    -> smooth animation when colors change */}
//         <button className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition">
//           Get Started
//         </button>
//       </div>
//     </div>
//   );
// }

// export default App;


// PS C:\Users\user\OneDrive\Desktop\my-react-app> git fetch origin
// From https://github.com/alok8850/my-react-app
//  * [new branch]      1-learning-the-navigator-object -> origin/1-learning-the-navigator-object
// PS C:\Users\user\OneDrive\Desktop\my-react-app> git checkout 1-learning-the-navigator-object
// M       src/App.tsx
// M       src/main.tsx
// branch '1-learning-the-navigator-object' set up to track 'origin/1-learning-the-navigator-object'.
// Switched to a new branch '1-learning-the-navigator-object'
// PS C:\Users\user\OneDrive\Desktop\my-react-app> 

// src/App.tsx - REPLACE COMPLETE FILE
import { useThreatStore } from './store'  // ← Uses your NEW store.ts
import './App.css'

export function App() {
  const { alerts, threats, addAlert, clearThreats } = useThreatStore()

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white p-8">
      <h1 className="text-4xl font-bold mb-8 text-center">🔒 Cybersecurity Dashboard</h1>
      
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        
        {/* Alerts Card */}
        <div className="bg-red-900/50 backdrop-blur-xl border border-red-500/30 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-red-300 mb-4">🚨 Active Alerts</h2>
          <div className="text-5xl font-black text-red-400 mb-6">{alerts}</div>
          <button 
            className="w-full bg-red-600 hover:bg-red-500 text-xl font-bold py-4 px-6 rounded-xl transition-all duration-200"
            onClick={addAlert}
          >
            New Alert
          </button>
        </div>
        
        {/* Threats Card */}
        <div className="bg-blue-900/50 backdrop-blur-xl border border-blue-500/30 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-blue-300 mb-4">⚠️ Threats</h2>
          <div className="text-5xl font-black text-blue-400 mb-6">{threats.length}</div>
          <button 
            className="w-full bg-blue-600 hover:bg-blue-500 text-xl font-bold py-4 px-6 rounded-xl transition-all duration-200"
            onClick={clearThreats}
          >
            Clear All
          </button>
        </div>

        {/* Status Card */}
        <div className="bg-green-900/50 backdrop-blur-xl border border-green-500/30 rounded-2xl p-8 md:col-span-2 lg:col-span-1">
          <h2 className="text-2xl font-bold text-green-300 mb-4">🛡️ System Status</h2>
          <div className="text-xl space-y-2">
            <div>✅ Firewall: Active</div>
            <div>✅ IDS/IPS: Running</div>
            <div>⚠️  VPN: 47 users</div>
          </div>
        </div>
      </div>

      {/* Threats List */}
      <div className="max-w-4xl mx-auto bg-gray-900/50 backdrop-blur-xl border border-gray-700 rounded-2xl p-8">
        <h2 className="text-3xl font-bold mb-6">📋 Recent Threats</h2>
        <div className="grid gap-4">
          {threats.map((threat, i) => (
            <div key={i} className="flex justify-between items-center p-4 bg-gray-800/50 hover:bg-gray-700 rounded-xl border-l-4 border-red-500">
              <span className="font-semibold text-lg">{threat}</span>
              <span className="text-sm text-gray-400 bg-gray-700 px-3 py-1 rounded-full">
                2min ago
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack Footer */}
      <div className="mt-12 text-center text-gray-400 text-sm">
        <p>React + TypeScript + Zustand + Tailwind CSS</p>
      </div>
    </div>
  )
}

export default App;

// import { useState } from 'react'

// export function App() {
//   // STATE MANAGEMENT: Multiple useState hooks
//   const [count, setCount] = useState(0)
//   const [name, setName] = useState('')
//   const [todos, setTodos] = useState<string[]>([])

//   const addTodo = () => {
//     if (name.trim()) {
//       setTodos([...todos, `${name} - ${count}`])
//       setName('')
//     }
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 text-white p-8">
//       {/* Header */}
//       <div className="max-w-4xl mx-auto">
//         <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-12 text-center">
//           React State Management Demo
//         </h1>
        
//         <div className="grid lg:grid-cols-2 gap-8">
          
//           {/* Counter Card */}
//           <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-300">
//             <h2 className="text-3xl font-bold text-blue-300 mb-6 text-center">Counter</h2>
//             <div className="text-center">
//               <div className="text-6xl font-black text-white mb-8 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-2xl">
//                 {count}
//               </div>
//               <button 
//                 onClick={() => setCount(count + 1)}
//                 className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-xl font-bold px-12 py-6 rounded-2xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 active:scale-95"
//               >
//                 + Increment
//               </button>
//             </div>
//           </div>

//           {/* Todo Card */}
//           <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-300">
//             <h2 className="text-3xl font-bold text-emerald-300 mb-6 text-center">Todo List</h2>
            
//             {/* Input */}
//             <div className="flex gap-4 mb-8">
//               <input 
//                 value={name} 
//                 onChange={(e) => setName(e.target.value)}
//                 placeholder="Enter todo item..."
//                 className="flex-1 bg-white/20 border border-white/30 rounded-2xl px-6 py-4 text-xl placeholder-gray-300 focus:outline-none focus:ring-4 focus:ring-blue-500/50 backdrop-blur-sm"
//               />
//               <button 
//                 onClick={addTodo}
//                 disabled={!name.trim()}
//                 className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 disabled:opacity-50 disabled:cursor-not-allowed text-xl font-bold px-8 py-4 rounded-2xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 active:scale-95 whitespace-nowrap"
//               >
//                 Add Todo
//               </button>
//             </div>

//             {/* Todos List */}
//             <div className="max-h-96 overflow-y-auto space-y-3">
//               {todos.length === 0 ? (
//                 <div className="text-center py-12 text-gray-400">
//                   <div className="text-4xl mb-4">📝</div>
//                   <p className="text-xl">No todos yet. Add one above!</p>
//                 </div>
//               ) : (
//                 todos.map((todo, i) => (
//                   <div 
//                     key={i} 
//                     className="group bg-white/10 hover:bg-white/20 border border-white/20 rounded-2xl p-6 backdrop-blur-sm hover:scale-[1.02] transition-all duration-200 flex justify-between items-center"
//                   >
//                     <span className="text-lg font-medium">{todo}</span>
//                     <div className="text-sm text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">
//                       #{i + 1}
//                     </div>
//                   </div>
//                 ))
//               )}
//             </div>
//           </div>
//         </div>

//         {/* Tech Stack */}
//         <div className="mt-20 text-center text-gray-300">
//           <p className="text-xl mb-4">Built with React + TypeScript + Tailwind CSS + useState</p>
//           <div className="flex justify-center gap-6 text-2xl">
//             <span>⚛️</span>
//             <span>🔤</span>
//             <span>🎨</span>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default App;