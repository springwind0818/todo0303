import { useState, useEffect, useRef } from 'react'
import './App.css'

function App() {
  // --- 1. 상태 관리 (useState) ---
  const [todos, setTodos] = useState([
    { id: 1, text: '코딩 공부하기' },
    { id: 2, text: '리액트 마스터하기' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [now, setNow] = useState(new Date()); // 현재 시간 상태
  const [quote, setQuote] = useState(''); // 랜덤 명언 상태

  // --- 2. 변수 관리 (useRef) ---
  // 아이템 추가 시 입력창으로 포커스를 이동시키기 위해 사용
  const inputRef = useRef(null);

  // 명언 데이터 (간단한 예시)
  const quotes = [
    "시작이 반이다.",
    "오늘 할 일을 내일로 미루지 말자.",
    "작은 변화가 큰 차이를 만든다.",
    "끝날 때까지 끝난 게 아니다.",
    "어제보다 나은 오늘을 만들자."
  ];

  // --- 3. 생명주기 관리 (useEffect) ---
  useEffect(() => {
    // [기능 A] 1초마다 현재 시간 업데이트 (타이머/시계)
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);

    // [기능 B] 컴포넌트가 처음 나타날 때 랜덤 명언 설정
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    setQuote(randomQuote);

    // 컴포넌트가 사라질 때 타이머 청소 (메모리 누수 방지)
    return () => clearInterval(timer);
  }, []);

  // --- 4. 주요 함수들 ---
  const addItem = () => {
    if (inputValue.trim() === '') return;

    const newTodo = {
      id: Date.now(),
      text: inputValue
    };

    setTodos([...todos, newTodo]);
    setInputValue('');
    
    // 추가 후 입력창에 자동으로 커서(포커스) 깜빡이게 하기 (useRef 활용)
    inputRef.current.focus();
  };

  const deleteItem = (id) => {
    // "나 삭제할 번호 아니지?" 라고 물어보고 남은 애들로만 새 리스트 만들기
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="App" style={{ padding: '20px', textAlign: 'center' }}>
      {/* 현재 시간 표시 영역 */}
      <div className="timer-section">
        <h2>현재 시간: {now.toLocaleTimeString()}</h2>
      </div>

      {/* 랜덤 명언 영역 */}
      <div className="quote-box" style={{ background: '#f0f0f0', padding: '10px', margin: '20px 0' }}>
        <p><strong> 오늘의 명언: </strong> {quote}</p>
      </div>

      <h1 id='head'>* TodoList *</h1>

      <div className="input-container">
        <input 
          ref={inputRef} // useRef 연결
          value={inputValue} 
          onChange={(e) => setInputValue(e.target.value)} 
          placeholder="할 일을 입력하세요"
          onKeyPress={(e) => e.key === 'Enter' && addItem()} // 엔터키 지원
        />
        <button onClick={addItem}>추가하기</button>
      </div>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {todos.map((todo) => (
          <li key={todo.id} style={{ margin: '10px 0' }}>
            {todo.text} 
            <button onClick={() => deleteItem(todo.id)} style={{ marginLeft: '10px' }}>삭제</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;