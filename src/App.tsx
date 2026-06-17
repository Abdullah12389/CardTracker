import { useEffect, useRef, useState } from 'react'
import { PatternFormat } from 'react-number-format'
import { Eye, EyeOff, Edit2, Trash2 } from 'lucide-react'

interface Card{
  id:number
  number:string,
  type:string,
  nvc:number,
  owner:string,
  password:number
}
interface CardUIProps extends Card{
  setAction:(action:Action)=>void
}
function CardUI({ id,number, nvc, password, type, owner,setAction }: CardUIProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showClick,setIsClicked] =useState(false);
  const timeout = useRef(null)
  useEffect(()=>{
    if(showClick){
      timeout.current = setTimeout(()=>{
        setIsClicked(false);
        setShowPassword(false);
      },3000)
    }
    return ()=>clearTimeout(timeout.current)
  },[showClick])

  return (
    <div className="relative w-96 h-56 bg-linear-to-br from-slate-700 to-slate-900 rounded-2xl p-6 text-white shadow-2xl flex flex-col justify-between border border-white/10 group">
      
      {/* Edit & Delete Icons (Visible on Hover) */}
      <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
        onClick={()=>setAction({name:"edit",id:id})} 
        className="p-2 hover:bg-white/20 rounded-full transition-colors">
          <Edit2 size={16} />
        </button>
        <button
        onClick={()=>setAction({name:"delete",id:id})}  
        className="p-2 hover:bg-red-500/50 rounded-full transition-colors">
          <Trash2 size={16} />
        </button>
      </div>

      {/* Card Header/Type */}
      <div className="flex justify-between items-start">
        <div className="text-xs font-light tracking-widest opacity-80">{type}</div>
      </div>

      {/* Card Number */}
      <div className="text-xl tracking-[0.2em] font-mono">
        {number}
      </div>

      {/* Details Row */}
      <div className="flex justify-between items-end">
        <div>
          <div className="text-[10px] uppercase opacity-60">Card Holder</div>
          <div className="text-sm font-medium">{owner}</div>
        </div>
        
        {/* Password & CVC Section */}
        <div className="flex flex-col items-end gap-2">
          <div className="flex items-center gap-2">
            <div className="text-sm font-mono tracking-widest">
              {showPassword ? password : "****"}
            </div>
            <button 
              onClick={() =>{ 
                setShowPassword(!showPassword);
                setIsClicked(true)
              }} 
              className="opacity-60 hover:opacity-100">
              {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
            </button>
          </div>
          
          <div className="text-right">
            <div className="text-[10px] uppercase opacity-60">CVC</div>
            <div className="text-sm font-medium">{nvc}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
interface DialogProps{
  open:boolean,
  setnewCard:any,
  setOpen:any,
  cardInfo?:Card
}
function Dialogue({open,setnewCard,setOpen,cardInfo}:DialogProps){
  const [showPassword, setShowPassword] = useState(false);
  const [card,setCard] = useState({
    "owner":cardInfo?cardInfo.owner:"",
    "password":cardInfo?cardInfo.password:"",
    "type":cardInfo?cardInfo.type:"",
    "nvc":cardInfo?cardInfo.nvc:"",
    "number":cardInfo?cardInfo.number:""
  })
  const submitCard = (e) => {
    e.preventDefault()
    setnewCard(card)
    setOpen(false)
    setCard({    
      "owner":"",
      "password":"",
      "type":"",
      "nvc":"",
      "number":""
    })
  }
  const handleChange=(e)=>{
    const {name,value} = e.target;
    setCard((prev)=>({...prev, [name]:value}))
  }
  return(
    <dialog 
      open={open}
      className={`backdrop:bg-black/50 border-0 p-8 rounded-3xl -translate-y-1/2 -translate-x-1/2 left-1/2 top-1/2 ${open?"flex flex-col":""} gap-6 m-0 bg-white shadow-2xl w-full max-w-md`}
    >
      <div onClick={() => setOpen(false)} className="absolute right-4 top-4 cursor-pointer text-gray-400 hover:text-black transition-colors font-bold">✕</div>
      
      <h2 className="text-xl font-semibold text-gray-800">Add Payment Method</h2>

      <div className="flex flex-col gap-4">
        <PatternFormat
          format= "#### #### #### ####"
          className="border border-gray-300 rounded-lg p-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          type="text" 
          name="number"
          placeholder="Card Number" 
          value={card.number} 
          onChange={handleChange}
        />
        
        <div className="flex gap-4">
          <PatternFormat
            format='###' 
            className="border border-gray-300 rounded-lg p-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            type="text" 
            name="nvc"
            placeholder="CVC" 
            value={card.nvc} 
            onChange={handleChange}
          />
          <input
            className="border border-gray-300 rounded-lg p-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            type="text" 
            placeholder="Type (e.g. Visa)" 
            name="type"
            value={card.type} 
            onChange={handleChange}
          />
        </div>

        <input 
          className="border border-gray-300 rounded-lg p-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          type="text"  
          placeholder="Card Holder Name" 
          value={card.owner}
          name="owner" 
          onChange={handleChange}
        />
      </div>
      <div className="relative w-full">
        <PatternFormat
          format="####"
          type={showPassword ? "text" : "password"}
          placeholder="Security PIN"
          name="password"
          value={card.password}
          onValueChange={(values) => {
            // Manually trigger your handleChange
            handleChange({ target: { name: 'password', value: values.value } });
          }}
          className="border border-gray-300 rounded-lg p-3 w-full pr-12 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-3.5 text-gray-400 hover:text-gray-600 transition-colors"
        >
          {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      </div>
      <button 
        onClick={submitCard}
        className="bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition-colors shadow-md mt-2"
      >
        Submit
      </button>
    </dialog>
  ) 
}
type Action = {
  name: string,
  id: number
}
function App() {
  const [cards,setCards] =useState<Card[]>(()=>{
    const savedCards = localStorage.getItem("userCards")
    return savedCards ? JSON.parse(savedCards):[]
  });
  const [newCard,setnewCard] = useState<Card>();
  const [open,setOpen] = useState<boolean>(false);
  const [action,setAction] = useState<Action>() 
  const [cardInfo,setCardInfo] =  useState<Card>()
  useEffect(()=>{
    localStorage.setItem("userCards",JSON.stringify(cards))
  },[cards])
  useEffect(()=>{
    if(newCard){
      addCard(newCard)
    }
    else if(action && action.name=="delete"){
      deleteCard()
    }
    else if(action && action.name == "edit"){
      const foundCard = cards.find((card)=>card.id==action.id) 
      console.log(foundCard)
      setCardInfo(foundCard)
      setOpen(true)
    }
    },[newCard,action])
  const addCard = (newCard:Card) =>{
    setCards((prev)=>[...prev,newCard])
  }
  const deleteCard=()=>{
    setCards((prev)=>[
      ...prev.slice(0,action.id),
      ...prev.slice(action.id+1)
    ])
  }
  const editCard=()=>{

  }
  return (
    <>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        {/* Top Search Bar */}
        <div className="w-full p-6 bg-white border-b border-gray-200">
          <input 
            type="text" 
            placeholder="Search your cards..." 
            className="w-full max-w-lg px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Main Content Area */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-6 p-6">
          
          {/* Left Pane: Controls */}
          <div className="md:col-span-1 p-4">
            <button 
              onClick={() => setOpen(true)}
              className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:bg-blue-700 transition-all"
            >
              + Add New Card
            </button>
          </div>

          {/* Right Pane: Card Grid */}
          <div className="md:col-span-3">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {cards.map((value, index) => (
                <div key={index} className="flex justify-center">
                  <CardUI id={index} setAction={setAction} {...value}/>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Dialog */}
        <Dialogue open={open} setnewCard={setnewCard} setOpen={setOpen} cardInfo={cardInfo?cardInfo:null} />
      </div>
    </>
  )
}

export default App;
