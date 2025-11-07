const Status = ['active', 'completed'];

const StatusLabel = {
    [Status[0]]: 'Выполнена',
    [Status[1]]: 'Не выполнена',
}

const StatusClass = {
    [Status[0]]: 'status-active',
    [Status[1]]: 'status-completed',
}

export { Status, StatusLabel, StatusClass };