import React from 'react';
import './style.css';

export default function App() {
  const genders = [
    'Male',
    'Female',
    'Transgender',
    'Other',
    'Prefer Not to Say',
  ];
  const languages = ['Hindi', 'English', 'Urdu', 'Bengali', 'Tamil', 'Marathi'];
  const [allData, setAllData] = React.useState([]);
  const handleAllForm = () => {
    setAllData((pre) => [
      ...pre,
      {
        name: '',
        email: '',
        age: '',
        dob: '',
        gender: '',
        lang: [],
        id: Date.now(),
      },
    ]);
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(allData, 'Akhlaque');
  };
  const handleChange = (e, currentId) => {
    const { name, value, type, checked } = e.target;
    // console.log(value, 'value');
    setAllData((pre) => {
      if (type === 'radio') {
        return pre.map((item) =>
          item.id === currentId ? { ...item, gender: value } : item
        );
      } else if (type === 'checkbox') {
        return pre.map((item) =>
          item.id === currentId
            ? {
                ...item,
                lang: checked
                  ? [...item.lang, value]
                  : item.lang.filter((i) => i !== value),
              }
            : item
        );
      } else {
        return pre.map((item) =>
          item.id === currentId ? { ...item, [name]: value } : item
        );
      }
    });
  };
  return (
    <div>
      <button onClick={handleAllForm}>Add Form</button>
      {allData.length > 0 && (
        <form onSubmit={handleSubmit}>
          {allData.map((item) => (
            <div>
              <input
                name="name"
                type="text"
                value={item.name}
                placeholder="Enter Name"
                onChange={(e) => handleChange(e, item.id)}
              />
              <input
                name="email"
                type="text"
                value={item.email}
                placeholder="Enter email"
                onChange={(e) => handleChange(e, item.id)}
              />
              <input
                name="age"
                type="number"
                value={item.age}
                placeholder="Enter Age"
                onChange={(e) => handleChange(e, item.id)}
              />
              <input
                name="dob"
                type="date"
                value={item.dob}
                // placeholder="Enter Date Of Birth"
                onChange={(e) => handleChange(e, item.id)}
              />
              <div className="radio-group">
                {genders.map((gender) => (
                  <label key={gender}>
                    <input
                      name={`name-${item.id}`}
                      type="radio"
                      value={gender}
                      checked={item.gender === gender}
                      onChange={(e) => handleChange(e, item.id)}
                    />
                    {gender}
                  </label>
                ))}
              </div>

              <div className="checkbox-group">
                {languages.map((lang) => (
                  <label key={lang}>
                    <input
                      name="lang"
                      type="checkbox"
                      value={lang}
                      checked={item.lang.includes(lang)}
                      onChange={(e) => handleChange(e, item.id)}
                    />
                    {lang}
                  </label>
                ))}
              </div>
              <input type="submit" />
            </div>
          ))}
        </form>
      )}
    </div>
  );
}
