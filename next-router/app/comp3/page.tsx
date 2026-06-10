"use client"

import Link from "next/link";
import { useState } from "react";

import Student from "../components/Student"
import { students } from "../data/data";

export default function Comp3(){

    // 컴포넌트에서 다른 컴포넌트로 이동 데이터를 전달하는 작업
    // html => html / html -> 서버 / 컴포넌트 -> 컴포넌트
    
    // 전달상식 2가지
    // 1. Path Variable : /comp1/2/4/abc
    // 2. Query String : /comp1?id=1&page=3

    // path variable => params 객체로 접근([id] 동적 폴더 사용)
    // Query String => searchParams 객체로 접근(?key=value&key=value)

    // 한글깨짐 현상 발생
    const id = '홍길동'

    // query string으로 param으로 idName, age 전송
    // idName, age => input

    const [input, setInput] = useState({
        idName:'',
        age:''
    })

    const {idName, age} = input

    const onChange = (e: any) =>{
        const { name, value } = e.target;
        setInput(prev => ({
        ...prev,
        [name]: value
    }));
    };

    return(
        <div>
            <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
                <main className="flex flex-1 w-full max-w-3xl flex-col items-center py-32 px-16 bg-white dark:bg-black sm:items-start">                  
                    <h1 className="text-3xl">comp3 page</h1>
                    <div className="flex flex-col items-center gap-3">
                        {/* path variable 방식으로 param.tsx 컴포넌트에 값을 전달 */}
                        <Link href={`/param/${id}`}>path variable로 데이터 전달</Link>

                        {/* Query String 방법으로 param2.tsx 컴포넌트에 값을 전달 */}
                        <Link href={`/param2?id=1234&nick=abcd`}>Query String로 데이터 전달</Link>
                    </div>

                    <div className="flex flex-col items-center gap-3">
                        <input type="text" name="idName" value={idName} onChange={onChange} 
                        className="p-2 border border-gray-300 text-bold" />
                        <input type="text" name="age" value={age} onChange={onChange} 
                        className="p-2 border border-gray-300 text-bold"/>
                        <Link href={`/param?idName=${idName}&&age=${age}`}>
                            <button className="bg-blue-500 text-white ml-3 px-4 py-2 rounded">전송</button>
                        </Link>
                    </div>

                    <div className="flex flex-col items-center gap-3">
                        {/* students 데이터를 가져와서 출력 */}
                        {/* students 데이터를 클릭하면 학생의 이름을 param3/name으로 전달 */}
                        {/* 한 폴더안에 동적 폴더가 여러개면 error / 한폴더(한경로)안에 page.tsx여러개면 error */}
                        {
                            students.map(s => (
                                <Link href={`/param3/${s.name}`}> <Student std={s} key={s.id} /> </Link>
                            ))
                        }
                    </div>
                </main>
            </div>
        </div>
    )
}