export function formatDateTimeForUI(date:Date):string
{
    return `${date.toLocaleString(undefined, {
        day: "2-digit",
        month: "short",
        year: "numeric"
    })} - ${
        date.toLocaleString(undefined, {
        hour:"2-digit",
        minute:"2-digit"
    })
    }`;
}