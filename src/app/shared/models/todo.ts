

export interface Itodo{
    todoId: string;
    todoItem: string;
    isCompleted: boolean;
}

export interface ItodoRes{
    msg : string;
    data :Itodo
}