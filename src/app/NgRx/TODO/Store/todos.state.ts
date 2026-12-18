

export interface ITodo {

    "id": number,
    "title": string,

}

export interface ITodoState {
    todo: ITodo[];
}


export interface ICreatePayLoad{
    title : string
}