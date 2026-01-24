export const NameList = () => {
    const names = ['Alice', 'Bob', 'Charlie', `Alice`];
    const nameElements = names.map((name, index) => <h2 key={index}>{index}{name}</h2>);
    return (
    <div>
        
        {nameElements}
        </div>);

};
