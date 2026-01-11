import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Test from './components/Test';
import Button from './components/Button';
import Fv from './components/Fv';
import CircularProgress from '@mui/material/CircularProgress';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <Test 
        bb="おはようございます"
        zz="こんにちは" 
        age={1} 
        gs="テスト" /> */}
        
      <Button text="送信"/>
      <Button text="決定"/>
      <Button text="リセット"/>

      <Fv text="無事課題完了しました"/>

       <CircularProgress />
    </>
  );
}

export default App;
