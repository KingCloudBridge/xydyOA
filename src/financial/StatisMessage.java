/***
 * 表attendance_record实体类
 */
package financial;

import java.util.Date;

//import java.math.Double;

public class StatisMessage implements java.io.Serializable
{
	private static final long	serialVersionUID	= 1L;
	
	private String				emp_code;
	private String				question;
	private String				answer;
	private String				answer_desc;
	private int					score;
	private Date				occur_date;
	
	public StatisMessage()
	{
	}
	
	public String getEmp_code()
	{
		return emp_code;
	}
	
	public void setEmp_code(String empCode)
	{
		emp_code = empCode;
	}
	
	public String getQuestion()
	{
		return question;
	}
	
	public void setQuestion(String question)
	{
		this.question = question;
	}
	
	public String getAnswer()
	{
		return answer;
	}
	
	public void setAnswer(String answer)
	{
		this.answer = answer;
	}
	
	public String getAnswer_desc()
	{
		return answer_desc;
	}
	
	public void setAnswer_desc(String answerDesc)
	{
		answer_desc = answerDesc;
	}
	
	public int getScore()
	{
		return score;
	}
	
	public void setScore(int score)
	{
		this.score = score;
	}
	
	public Date getOccur_date()
	{
		return occur_date;
	}
	
	public void setOccur_date(Date occurDate)
	{
		occur_date = occurDate;
	}
	
}
