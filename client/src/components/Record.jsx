import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

const Record = () => {
  const [form, setForm] = useState({
    name: "",
    position: "",
    level: "",
  });
  const [isNew, setIsNew] = useState(true);
  const params = useParams();
  const navigate = useNavigate();

  // Fetch record data if editing an existing record
  useEffect(() => {
    async function fetchData() {
      const id = params.id?.toString() || "undefined";
      if (!id || id === "undefined") {
        return;
      }
      setIsNew(false);
      const response = await fetch(
        `http://localhost:5050/records/${params.id.toString()}`
      );
      if (!response.ok) {
        const message = `An error has occurred: ${response.statusText}`;
        window.alert(message);
        return;
      }
      const record = await response.json();
      if (!record) {
        window.alert(`Record with id ${id} not found`);
        navigate("/");
        return;
      }
      setForm(record);
    }
    fetchData();
    return;
  }, [params.id, navigate]);

  //update state properties on change
  function updateForm(value) {
    //console.log("Updating form with value: ", value);
    return setForm((prev) => {
      return { ...prev, ...value }; //merge the previous state with the new value(s
    });
  }

  //submit form
  async function onSubmit(e) {
    e.preventDefault();
    const person = { ...form };
    //console.log("Submitting form with data: ", person);
    try {
      let response;
      //adding a new record
      if (isNew) {
        response = await fetch("http://localhost:5050/records", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(person),
        });
        //console.log("POST request body: ", person);
      } else {
        //editing an existing record
        const id = params.id.toString();
        response = await fetch(`http://localhost:5050/records/${id}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(person),
        });
      }
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
    } catch (error) {
      console.log("An error occurred while submitting the form: ", error);
    } finally {
      setForm({ name: "", position: "", level: "" });
      navigate("/");
    }
  }
  return (
    <>
      <h3 className="text-lg font-semibold p-4">
        Create / Update Employee Record
      </h3>
      <form
        onSubmit={onSubmit}
        className="border rounded-lg overflow-hidden p-4"
      >
        <div className="grid grid-cols-1 gap-x-8 gap-y-10 border-b border-slate-900/10 pb-12 md:grid-cols-2">
          <div>
            <h2 className="text-base font-semibold leading-7 text-slate-900">
              Employee Info
            </h2>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              Please provide the employee's information below.
            </p>
          </div>

          <div className="grid max-w-2xl grid-cols-1 gap-x-6 gap-y-8">
            <div className="sm:col-span-4">
              <label
                htmlFor="name"
                className="block text-sm font-medium leading-6 text-slate-900"
              >
                Name
              </label>
              <div className="mt-2">
                <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-slate-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                  <input
                    type="text"
                    name="name"
                    id="name"
                    className="block flex-1 border-0 bg-transparent py-1.5 pl-3 pr-12 text-sm leading-6 text-slate-900 placeholder:text-slate-400 focus:ring-0"
                    placeholder="Enter employee name"
                    value={form.name}
                    onChange={(e) => updateForm({ name: e.target.value })}
                  />
                </div>
              </div>
            </div>
            <div className="sm:col-span-4">
              <label
                htmlFor="position"
                className="block text-sm font-medium leading-6 text-slate-900"
              >
                Position
              </label>
              <div className="mt-2">
                <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-slate-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                  <input
                    type="text"
                    name="position"
                    id="position"
                    className="block flex-1 border-0 bg-transparent py-1.5 pl-3 pr-12 text-sm leading-6 text-slate-900 placeholder:text-slate-400 focus:ring-0"
                    placeholder="Enter employee position"
                    value={form.position}
                    onChange={(e) => updateForm({ position: e.target.value })}
                  />
                </div>
              </div>
            </div>
            <div>
              <fieldset className="mt-4">
                <legend className="sr-only">Positions Available</legend>
                <div className="flex items-center">
                  <input
                    type="radio"
                    id="positionOptions"
                    name="positionOptions"
                    value="Intern"
                    checked={form.level === "Intern"}
                    onChange={(e) => updateForm({ level: e.target.value })}
                    className="h-4 w-4 border-slate-300 text-slate-600 focus:ring-slate-600 cursor-pointer"
                  />
                  <label
                    htmlFor="positionIntern"
                    className="ml-3 block text-sm font-medium leading-6 text-slate-900 mr-4"
                  >
                    Intern
                  </label>
                  <input
                    type="radio"
                    id="positionJunior"
                    name="positionOptions"
                    value="Junior"
                    checked={form.level === "Junior"}
                    onChange={(e) => updateForm({ level: e.target.value })}
                    className="h-4 w-4 border-slate-300 text-slate-600 focus:ring-slate-600 cursor-pointer"
                  />
                  <label
                    htmlFor="positionJunior"
                    className="ml-3 block text-sm font-medium leading-6 text-slate-900 mr-4"
                  >
                    Junior
                  </label>
                  <input
                    type="radio"
                    id="positionSenior"
                    name="positionOptions"
                    value="Senior"
                    checked={form.level === "Senior"}
                    onChange={(e) => updateForm({ level: e.target.value })}
                    className="h-4 w-4 border-slate-300 text-slate-600 focus:ring-slate-600 cursor-pointer"
                  />
                  <label
                    htmlFor="positionSenior"
                    className="ml-3 block text-sm font-medium leading-6 text-slate-900 mr-4"
                  >
                    Senior
                  </label>
                </div>
              </fieldset>
            </div>
          </div>
        </div>
        <input
          type="submit"
          value="Submit"
          className="mt-4 inline-flex justify-center rounded-md border border-transparent bg-indigo-600 px-3 py-1.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        />
      </form>
    </>
  );
};
export default Record;
