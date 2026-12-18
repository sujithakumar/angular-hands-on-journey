import { Component, effect, inject, OnInit, signal } from '@angular/core';
import { ICreatePayLoad, ITodo, ITodoState } from '../Store/todos.state';
import { TodoService } from '../Services/todo-service';
import { Store } from '@ngrx/store';
import * as TODO_ACTIONS from '../Store/todos.action';
import { selectTodo } from '../Store/todos.selector';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-todo',
  styleUrl: './todo.scss',
  templateUrl: './todo.html',
})
export class Todo implements OnInit {

  private store = inject(Store);
  private service = inject(TodoService);
  newItem = " ";
  showAdd = false;
  showUpdate = false;
  todoId = 0;

  // Called in injection context (class field)
  todoData = this.store.selectSignal(selectTodo);
  dummyData = signal<any>([]);

  constructor() {
    effect(() => {
      console.log('Todos updated:', this.todoData());
    });
  }

  ngOnInit(): void {
    this.store.dispatch(TODO_ACTIONS.loadTodos());
  }

  onAdd() {
    if (this.newItem.trim().length == 0) {
      return;
    }
    let payload: ICreatePayLoad = {
      title: this.newItem
    }
    if (this.showAdd) {
      this.store.dispatch(TODO_ACTIONS.createTodo({ payload }));
    }
    if (this.showUpdate) {
      this.store.dispatch(TODO_ACTIONS.updateTodo({ id: this.todoId, payload }));
    }
    this.newItem = '';
  }

  onUpdateClick(selectedTodo: ITodo) {
    this.showAdd = false;
    this.showUpdate = true;
    this.todoId = selectedTodo.id;
    this.newItem = selectedTodo.title;
  }


  onDelete(inp: number) {
    this.store.dispatch(TODO_ACTIONS.deleteTodo({ id: inp }))
  }

}
