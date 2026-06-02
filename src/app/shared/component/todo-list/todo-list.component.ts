import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../models/todo';
import { todoServices } from '../../services/todo.services';
import { MatDialog, MatDialogConfig, MatDialogRef } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { SnackBarServices } from '../../services/snackBar.services';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {

  todoArr : Array<Itodo> = []
  constructor(
    private _todoServices : todoServices,
    private _Dialog : MatDialog,
    private _snackBar : SnackBarServices
  ) { }

  ngOnInit(): void {
    this._todoServices.fetchTodo()
        .subscribe({
          next : data =>{
            console.log(data);
            this.todoArr = data
          },
          error : err =>{
            console.log(err);
          }
        })
  }

  TrackByTodoId(index : number , todo : Itodo){
    return todo.todoId
  }

  onTodoRemove(RemoveId : string){
    let config = new MatDialogConfig()
    config.width = '400px',
    config.disableClose = true
    config.data =` Are you sure? You want to remove TodoItem With Id ${RemoveId}`
   let MatDailogRef =   this._Dialog.open(GetConfirmComponent, config)
   MatDailogRef.afterClosed()
      .subscribe(getConfirm =>{
        if(getConfirm){
          this._todoServices.RemoveTodo(RemoveId)
          .subscribe({
            next : data =>{
              console.log(data)
              this._snackBar.OpenSnackBar(data.msg)

            },
            error : err =>{
              console.log(err);
            }
          })
        }
      })
  }

  onTodoEdit(todo : Itodo){
      this._todoServices.editTodoSub$.next(todo)
  }
}
