import React, { useState } from "react";
interface Props {
    addTodo: (text: string) => void;
}
const todoForm = ({ addTodo }: Props) => {
    const [text, setText] = useState('');
    const handleSubmit: React.FormEventHandler<HTMLFormElement> = (e) => {
        e.preventDefault();
        if (!text.trim()) {
            alert("Vui Lòng Nhập Todo !")
            return;
        }
        addTodo(text)
        setText("");

    }
    return (
        <div className=" mt-2 p-5">
            <div className="mb-3">
                <form onSubmit={handleSubmit}>
                    <label className="form-label fw-800 ">Tên Công Việc</label>
                    <input type="text"
                        value={text}
                        className="form-control"
                        id="exampleFormControlInput1"
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Nhập Công Việc" />
                    <button type="submit" className="btn btn-success mt-4 p-2 ">Thêm Công Việc</button>
                </form>
            </div>
        </div>
    )
}
export default todoForm;