import React, { useState } from 'react';

function App({callback, isFetched}) {
      const [name, setName] = useState('');
      const [inValid, setInValid] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name.length || name.length > 200) {
            setInValid(true);

            return;
        }

        callback(name);
        setName('');
        setInValid(false);
    }

    return (
         <form className="app-edit" onSubmit={handleSubmit}>
              <label className="app-edit__label" htmlFor="basic-url">Название блока</label>
              <div className="input-group mb-0">
                  <input type="text" className="form-control" id="basic-url" aria-describedby="basic-addon3" onChange={(e) => setName(e.target.value)} value={name}/>
              </div>
              <div className="mt-3">
                  <button type="submit" className="btn btn-primary">Изменить</button>
                  {isFetched && <span className="valid-feedback d-block pl-3">Готово</span>}
                  {inValid && <span className="invalid-feedback d-block">
                      Некорректное название
                  </span>}
              </div>
         </form>
    );
}

export default App;
