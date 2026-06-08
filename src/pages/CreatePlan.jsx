function CreatePlan() {
  return (
    <div style={{ padding: "30px" }}>
      <h1>Create Funeral Plan</h1>

      <input placeholder="Preferred Location" /><br /><br />

      <input placeholder="Ritual Type" /><br /><br />

      <input placeholder="Priest Preference" /><br /><br />

      <textarea
        placeholder="Special Instructions"
        rows="5"
        cols="40"
      ></textarea>

      <br /><br />

      <button>Save Plan</button>
    </div>
  );
}

export default CreatePlan;