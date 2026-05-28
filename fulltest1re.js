function getBandScore(score, total){

  const ratio = score / total;

  const bands = [
    {min: 0.97, band: 9.0},
    {min: 0.90, band: 8.5},
    {min: 0.80, band: 8.0},
    {min: 0.75, band: 7.5},
    {min: 0.70, band: 7.0},
    {min: 0.60, band: 6.5},
    {min: 0.50, band: 6.0},
    {min: 0.40, band: 5.5},
    {min: 0.30, band: 5.0},
    {min: 0.20, band: 4.5},
    {min: 0.10, band: 4.0},
    {min: 0.00, band: 3.0}
  ];

  for(let b of bands){

    if(ratio >= b.min){

      return b.band;

    }

  }

}

function checkAnswers(){

  let score = 0;

  const answers = {

    q1: "B",
    q2: "C",
    q3: "C",
    q4: "B",
    q5: "B",
    q6: "A"

  };

  for(let question in answers){

    const selected =
      document.querySelector(
        `input[name="${question}"]:checked`
      );

    const options =
      document.querySelectorAll(
        `input[name="${question}"]`
      );

    options.forEach(option => {

      option.parentElement.classList.remove(
        "correct",
        "wrong"
      );

      if(option.value === answers[question]){

        option.parentElement.classList.add(
          "correct"
        );

      }

    });

    if(selected){

      if(selected.value === answers[question]){

        score++;

      }

      else{

        selected.parentElement.classList.add(
          "wrong"
        );

      }

    }

  }

  const band =
    getBandScore(score, 6);

  document.getElementById("score").innerHTML =

  `
    <div class="result-box">

      <h2>Your Results</h2>

      <h2>
        Correct Answers:
        ${score}/6
      </h2>

      <h2>
        Estimated IELTS Band:
        ${band}
      </h2>

    </div>
  `;

}