import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { todoServices } from '../../services/todo.services';
import { Itodo } from '../../models/todo';
import { UuidServices } from '../../services/uuid.services';
import { SnackBarServices } from '../../services/snackBar.services';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {
 
  @ViewChild('todoForm') todoForm !: NgForm
  isInEditMode : boolean = false
  editTodo !: Itodo
  constructor(
    private _todoServices : todoServices,
    private _uuid : UuidServices,
    private _snackBar : SnackBarServices
  ) { }

  ngOnInit(): void {
    this.PatchTodo()
  }

  onTodoSumit(){
    if(this.todoForm.valid){
     let NEW_TODO : Itodo ={
       ...this.todoForm.value,
      todoId : this._uuid.Uuid()
     } 
     console.log(NEW_TODO)
     this._todoServices.addTodo(NEW_TODO)
        .subscribe({
          next : data =>{
            console.log(data)
            this._snackBar.OpenSnackBar(data.msg)
            this.todoForm.reset()

          },
          error : err =>{
            console.log(err);
          }
        })
    }
  }

  PatchTodo(){
    this._todoServices.editTodoSub$.subscribe({
      next : data =>{
        this.editTodo = data;
        this.isInEditMode = true
        this.todoForm.form.patchValue(data)
      }
    })
  }

  onUpdate(){
    if(this.todoForm.valid){
      let UPDATE_TODO :Itodo ={
        ...this.todoForm.value,
        todoId : this.editTodo.todoId
      }
      console.log(UPDATE_TODO)
      this._todoServices.UpdateTodo(UPDATE_TODO)
          .subscribe({
            next : data =>{
              console.log(data)
              this._snackBar.OpenSnackBar(data.msg);
              this.isInEditMode = false;
              this.todoForm.reset()
            },
            error : err =>{
              console.log(err)
            }
          })
    }
  }
}

