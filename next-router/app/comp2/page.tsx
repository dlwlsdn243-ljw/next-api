"use client"

import { ChangeEvent, useRef, useState } from "react"

export default function Comp2(){

    // 1. count +- => 0~10 useState()
    const [count, setCount] = useState<number>(0);

    const onIncres = ()=>{
        //+눌렀을 때 실행될 함수
        // number = number+1
        if (count >= 10){
            setCount(10);
        }else{
            setCount(n=>n+1)
            // 함수형 엡데이트 : 컴포넌트에 최적화 실킬때 사용
        }
    }

    const onDecres = ()=>{
        //-눌렀을 때 실행될 함수
        // number = number-1
        if(count<=0){
            setCount(0)
        }else{
            setCount(n=>n-1)
        }
    }

    // 2. input onChange  => useState()
    //    input 글자 출력 : {text} 

    // const [input, setInput] = useState({
    //     id: '',
    //     name: ''
    // })

    // const {id, name} = input

    // const onChange = (e:ChangeEvent<HTMLInputElement>) => {
    //     const {name, value} = e.target
    //     setInput({
    //         ...input,
    //         [name] : value
    //     }) 
    // }

    // const idInput = useRef<HTMLInputElement | null>(null);

    // const onClick = () => {
    //     setInput({
    //         id : '',
    //         name : ''
    //     })   
    // }

    // idInput.current?.focus();

    const [text, setText] = useState<string>('')

    const onChange = (e:React.ChangeEvent<HTMLInputElement>) =>{
        setText(e.target.value)
    }



    // 3. input onChange => input type = "color"
    //    <h2> 글자입력.... </h2>

    // 초기 색상
    const [color, setColor] = useState<string>("black")
    const colorChange = (e:ChangeEvent<HTMLInputElement>) => {
        setColor(e.target.value)
    }

    return(
        <div>
            <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
                <main className="flex flex-1 w-full max-w-3xl flex-col items-center py-32 px-16 bg-white dark:bg-black sm:items-start">                  
                    <h1 className="text-3xl">comp2 page</h1>
                        
                        {/* counter */}
                    <div className="m-5">
                        <h1 className="text-2xl m-2 text-center">{count}</h1>
                        <button className="px-4 py-2 mr-3 bg-blue-500 text-white rounded hover:bg-blue-700" onClick={onIncres}>+</button>
                        <button className="px-4 py-2 mr-3 bg-blue-500 text-white rounded hover:bg-blue-700" onClick={onDecres}>-</button>
                    </div>

                        {/* input */}
                    {/* <div className="m-5">
                        <input onChange = {onChange}
                            ref = {idInput}
                            className="border border-gray-300 p-2 mr-2"
                            value = {id}
                            type="text" 
                            name="id" 
                            id="" 
                            placeholder="id"/>

                        <input onChange = {onChange}
                            className="border border-gray-300 p-2"
                            value = {name}
                            type="text" 
                            name="name" 
                            id="" 
                            placeholder="name"/>
                        <button onClick={onClick}
                            className="px-4 py-2 ml-3 bg-blue-500 text-white hover:hg-blue-700">
                            reset</button>
                        <button></button>
                        <div className="mt-2">값 : {id} / {name}</div>
                    </div> */}

                    <div>
                        <input type="text" name="text" value = {text} onChange={onChange} />
                        <div>input 글자 : {text}</div>
                    </div>

                    <div className="m-5">
                        <input type="color" value={color} onChange={colorChange} />
                        <h2 style={{ color: color }}>글자입력....</h2>
                    </div>
                </main>
            </div>
        </div>
    )
}