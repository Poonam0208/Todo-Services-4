import { Injectable } from "@angular/core";
import { Itodo, ItodoRes } from "../models/todo";
import { Observable, of, Subject } from "rxjs";

@Injectable({
    providedIn: 'root'
})

export class todoServices{
      todoArr: Array<Itodo> = [
  {
    todoId: '501',
    todoItem: 'Watch Angular Tutorial',
    isCompleted: false
  },
  {
    todoId: '502',
    todoItem: 'Create Dashboard UI',
    isCompleted: true
  },
  {
    todoId: '503',
    todoItem: 'Fix Login Bug',
    isCompleted: false
  }
    ];

    editTodoSub$ : Subject<Itodo> = new Subject<Itodo>()

    fetchTodo(): Observable<Itodo[]>{
        return of (this.todoArr)
    }

    addTodo(todo : Itodo) : Observable<ItodoRes>{
        this.todoArr.push(todo)

        return of({
            msg : `Todo Item with Id ${todo.todoId} is added successfully !!!`,
            data : todo
        })
    }

    RemoveTodo(RemoveId : string): Observable<ItodoRes>{
        let GET_INDEX = this.todoArr.findIndex(t=> t.todoId === RemoveId)
        let RemoveTodo = this.todoArr.splice(GET_INDEX,1)
        return of({
            msg : `The Todo Item with Id ${RemoveId} is Removed successfully!!!`,
            data : RemoveTodo[0]
        })
    } 

    UpdateTodo(UpdateTodo : Itodo): Observable<ItodoRes>{
        let GET_INDEX = this.todoArr.findIndex(t => t.todoId === UpdateTodo.todoId)
        this.todoArr[GET_INDEX] = UpdateTodo
         
        return of({
            msg : ` The TodoItem with Id ${UpdateTodo.todoId} is Updated successfully !!!`,
            data : UpdateTodo
        })
    }
}
