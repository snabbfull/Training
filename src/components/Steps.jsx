import { useState } from "react";

export default function Steps() {
  const [items, setItems] = useState([]);
  const [date, setDate] = useState("");
  const [distance, setDistance] = useState("");
  const [editId, setEditId] = useState(null);

  // ---- utils ----

  // Преобразует дату "2020-07-21" в timestamp для сортировки
  function dateToStamp(d) {
    return new Date(d).getTime();
  }

  // Вывод даты в формате "21.07.2020"
  function formatDate(d) {
    return new Date(d).toLocaleDateString("ru-RU");
  }

  // ---- handlers ----

  function handleSubmit(e) {
    e.preventDefault();

    const distNum = parseFloat(distance);
    if (!date || isNaN(distNum)) return;

    // -------- режим редактирования --------
    if (editId !== null) {
      setItems((prev) =>
        prev
          .map((item) =>
            item.id === editId ? { ...item, date, distance: distNum } : item
          )
          .sort((a, b) => dateToStamp(b.date) - dateToStamp(a.date))
      );

      clearForm();
      return;
    }

    // -------- добавление --------
    setItems((prev) => {
      const found = prev.find((item) => item.date === date);

      // если дата есть — суммируем
      if (found) {
        return prev
          .map((item) =>
            item.date === date
              ? { ...item, distance: item.distance + distNum }
              : item
          )
          .sort((a, b) => dateToStamp(b.date) - dateToStamp(a.date));
      }

      // если даты нет — добавляем
      const newItem = {
        id: Math.random().toString(36).slice(2),
        date,
        distance: distNum,
      };

      return [...prev, newItem].sort(
        (a, b) => dateToStamp(b.date) - dateToStamp(a.date)
      );
    });

    clearForm();
  }

  function clearForm() {
    setDate("");
    setDistance("");
    setEditId(null);
  }

  function handleDelete(id) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  function handleEdit(item) {
    setDate(item.date);
    setDistance(item.distance);
    setEditId(item.id);
  }

  // ---- render ----

  return (
    <div className="steps-wrapper">
      <h2>Steps</h2>

      <form className="steps-form" onSubmit={handleSubmit}>
        <div>
          <label>Дата</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Пройдено (км)</label>
          <input
            type="number"
            step="0.1"
            value={distance}
            onChange={(e) => setDistance(e.target.value)}
            required
          />
        </div>

        <button type="submit">{editId ? "OK" : "Добавить"}</button>
      </form>

      <table className="steps-table">
        <thead>
          <tr>
            <th>Дата</th>
            <th>Км</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td>{formatDate(item.date)}</td>
              <td>{item.distance.toFixed(1)}</td>
              <td>
                <button className="edit-btn" onClick={() => handleEdit(item)}>
                  ✎
                </button>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(item.id)}
                >
                  ✘
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
