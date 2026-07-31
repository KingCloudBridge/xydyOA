package action;

import java.sql.Timestamp;
import java.util.Date;
import java.util.HashMap;
import java.util.regex.Pattern;
import javax.servlet.http.HttpServletRequest;
import org.apache.commons.logging.Log;
import org.apache.commons.logging.LogFactory;
import org.apache.struts2.ServletActionContext;
import service.StatisMessageService;
import util.CharCodeUtil;
import com.opensymphony.xwork2.ActionSupport;
import financial.StatisMessage;

public class StatisMessageAction extends ActionSupport
{
	
	private static final long		serialVersionUID	= 1L;
	
	private String					jsonString;
	private int						count				= -1;
	private StatisMessageService	statisMessageService;
	private static final Log	log	= LogFactory.getLog(StatisMessageAction.class);
	public void setStatisMessageService(StatisMessageService statisMessageService)
	{
		this.statisMessageService = statisMessageService;
	}
	
	@SuppressWarnings("unchecked")
	public String save()
	{
		HttpServletRequest request = ServletActionContext.getRequest();
		String empCode = ((HashMap<String, String>) request.getSession().getAttribute("AUTH_KEY")).get("EMPCODE");
		String empName = ((HashMap<String, String>) request.getSession().getAttribute("AUTH_KEY")).get("EMPNAME");
		try
		{
			
			String[] arry = jsonString.replace("{", "").replace("}", "").replace("\"", "").split(",");
			for (int i = 0; i < arry.length; i++)
			{
				String[] statisMessage = arry[i].split(":");
				String question = statisMessage[0];
				String answer = statisMessage[1];
				StatisMessage sm = new StatisMessage();
				sm.setEmp_code(empCode);
				sm.setQuestion(question);
				sm.setOccur_date(new Timestamp(new Date().getTime()));
				if ("B21".equals(question) || "B22".equals(question)||"B23".equals(question) || "B24".equals(question))//开放题目
				{
					sm.setScore(0);
					sm.setAnswer_desc(CharCodeUtil.convert(answer));
				} 
//				else if ("A09".equals(question) || "A27".equals(question)|| "A28".equals(question)|| "A29".equals(question)//多选题
//						|| "A31".equals(question))
//				{
//					String regEx1 = "[A-H]";
//					String s1 = CharCodeUtil.matchResult(Pattern.compile(regEx1), answer);
//					sm.setAnswer(s1);
//					sm.setScore(3);
//				} 
				else//单选题目
				{
					sm.setAnswer(answer.substring(0, 1));
					System.out.println(question+"*******"+answer);
					
					sm.setScore(Integer.parseInt(answer.substring(1)));
				}
				statisMessageService.saveStatisMessage(sm);
			}
			log.info("员工："+empName+"提交成功！");
			setJsonString("{success: true}");
		} catch (Exception e)
		{
			e.printStackTrace();
			setJsonString("{success: false}");
			log.info("员工："+empName+"提交失败！"+"-----失败原因："+e);
		}
		
		return SUCCESS;
	}
	
	@SuppressWarnings("unchecked")
	public String getStatisMessage()
	{
		HttpServletRequest request = ServletActionContext.getRequest();
		try
		{
			String empCode = ((HashMap<String, String>) request.getSession().getAttribute("AUTH_KEY")).get("EMPCODE");
			count = statisMessageService.getSatisMessage(empCode);
			jsonString = "{count:" + count + "}";
		} catch (Exception e)
		{
			e.printStackTrace();
			setJsonString("{success: false}");
		}
		
		return SUCCESS;
	}
	
	public String getJsonString()
	{
		return jsonString;
	}
	
	public void setJsonString(String jsonString)
	{
		this.jsonString = jsonString;
	}
	
}
