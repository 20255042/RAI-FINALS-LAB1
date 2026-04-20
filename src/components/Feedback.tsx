import React, { useState } from "react";

const Feedback: React.FC = () => {
  const [formData, setFormData] = useState({
    studentName: "",
    course: "",
    rating: "",
    comments: "",
  });


  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement > ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();


    if (
      formData.studentName !
      
   ) {
      alert("All fields are required!");
      return;
    }


    if (Number(formData.rating) < 1 || Number(formData.rating) > 5) {
      alert("Rating must be 1-5 only");
      return;
    }


    try {
      const res = await

    fetch("http://localhost:5000/feedback", {
            method: "POST",
            headers: {
            "Content-Type": "application/json",
            },
            body: JSON.stringify({
            studentName: formData.studentName,
            course: formData.course,
            rating: formData.rating,
            comments: formData.comments,
            }),
        });


      const data = await res.json();
      alert(data.message);

      // Clear form
      setFormData({
        studentName: "",
        course: "",
        rating: "",
        comments: "",
      });
    } catch (error) {
      console.error(error);
      alert("Error submitting feedback");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Course Feedback</h2>

      
      Name
      <input
        type="text"
        name="studentName"
        placeholder="Student Name"
        value={formData.studentName}
        onChange={handleChange}
      />

      Course 
      <select
        name="course"
        value={formData.course}
        onChange={handleChange}
      >
        <option value="">Select Course</option>
        <option value="Math">Math</option>
        <option value="Programming">Programming</option>
        <option value="Networking">Networking</option>
      </select>

      <div>
        <label>Rating:</label>
        {[1, 2, 3, 4, 5].map((num) => (
          <label key={num}>
            <input
              type="radio"
              name="rating"
              value={num}
              onChange={handleChange}
            />
            {num}
          </label>
        ))}
      </div>
          Comments
      <textarea
        name="comments"
        placeholder="Comments"
        value={formData.comments}
        onChange={handleChange}
      />

      <button type="submit">Submit Feedback</button>
    </form>
  );
};

export default Feedback;