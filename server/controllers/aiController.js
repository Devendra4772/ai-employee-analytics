const getRecommendation = async (req, res) => {
  try {
    const employee = req.body;

    if (!employee) {
      return res.status(400).json({
        success: false,
        message: "Employee data is required",
      });
    }

    let promotion = "";
    let training = "";
    let feedback = "";
    let ranking = "";

    const score = Number(employee.performanceScore);

    // High Performer
    if (score >= 85) {
      promotion =
        "Employee is highly recommended for promotion.";

      training =
        "Leadership and project management training recommended.";

      feedback =
        "Excellent performance with strong technical and problem-solving skills.";

      ranking = "Excellent";
    }

    // Medium Performer
    else if (score >= 60) {
      promotion =
        "Employee is performing well but needs improvement before promotion.";

      training =
        "Advanced technical training and communication skill improvement recommended.";

      feedback =
        "Good performance with strong growth potential.";

      ranking = "Good";
    }

    // Low Performer
    else {
      promotion =
        "Promotion is not recommended currently.";

      training =
        "Basic technical training and mentoring required.";

      feedback =
        "Employee performance needs improvement and consistency.";

      ranking = "Needs Improvement";
    }

    // Final AI-style response
    const recommendation = `
1. Promotion Recommendation:
${promotion}

2. Training Suggestions:
${training}

3. Performance Feedback:
${feedback}

4. Overall Ranking:
${ranking}
`;

    res.status(200).json({
      success: true,
      recommendation,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Failed to generate recommendation",
    });
  }
};

module.exports = {
  getRecommendation,
};