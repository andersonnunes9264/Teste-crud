"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button";
import { createTaskAction } from "./action/createTaskAction";


export default function CreateTask() {
    const [text, setText] = useState("");

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        await createTaskAction(text);
        window.location.reload();
        setText("");
    }

    return (
        <div>
            <form 
            className="flex w-md p-1 gap-1"
            onSubmit={(handleSubmit)}>
                <Input
                    placeholder="Digite sua tarefa"
                    className="w-5/6"
                    type="text "
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />
                <Button type="submit">Adicionar</Button>
            </form>
        </div>
    );
}