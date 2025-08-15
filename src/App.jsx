import { useCallback, useState, useEffect, useRef} from 'react'
import './App.css'

function App() {
  const [password, setPassword] = useState('');
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [copied, setCopied] = useState(false);
  const passwordReference = useRef(null);

  const generatePassword = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numberAllowed) str += "123456789";
    if (charAllowed) str += "!@#$%^&*";

    for (let i = 0; i < length; i++) {
      let index = Math.floor(Math.random() * str.length);
      pass += str.charAt(index);
    }

    setPassword(pass);
  }, [length, numberAllowed, charAllowed]);

  useEffect(() => {
    generatePassword();
  }, [length, numberAllowed, charAllowed, generatePassword]);

  const copyPasswordToClipBoard = () => {
    window.navigator.clipboard.writeText(password);
    passwordReference.current?.select();
    setCopied(true); // Show popup
    setTimeout(() => setCopied(false), 1500); // Hide after 1.5s
    
  }

  return (
    <>

      <div className='flex flex-col justify-center items-center w-screen h-screen'>
        <h1 className='text-white m-4 text-center text-2xl font-semibold'>Password Generator</h1>

        <div className="container flex w-screen justify-center">

          <div className="password-container relative">
            <div className='flex rounded-md overflow-hidden shadow mb-4'>
              <input className='px-2 py-1 outline-none w-full'
                type="text"
                readOnly
                placeholder='Password'
                value={password}
                ref={passwordReference}
              />

              <button
                className='bg-blue-700 text-white px-2'
                onClick={copyPasswordToClipBoard} // ✅ FIXED: use onClick
              >
                Copy
              </button>
            </div>

            {copied && (
              <div className='fixed top-4 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-4 py-2 text-sm rounded-md shadow-lg'>
                Copied!
              </div>
            )}

            <div className='flex items-center gap-x-4 text-orange-400'>
              <div className='flex gap-x-1'>
                <input className='cursor-pointer'
                  type="range"
                  min={6}
                  max={100}
                  value={length}
                  onChange={(e) => setLength(e.target.value)}
                  name="length"
                />
                <label htmlFor="length">Length : {length}</label>
              </div>

              <div className='flex gap-x-0.5'>
                <input
                  type="checkbox"
                  checked={numberAllowed}
                  onChange={() => setNumberAllowed(prev => !prev)}
                />
                <label htmlFor="number">Numbers</label>
              </div>

              <div className='flex gap-x-0.5'>
                <input
                  type="checkbox"
                  checked={charAllowed}
                  onChange={() => setCharAllowed(prev => !prev)}
                />
                <label htmlFor="character">Characters</label>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  )
}

export default App;

