package dao;

import java.sql.SQLException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.List;
import java.util.Map;

import net.sf.json.JSONArray;

import org.apache.commons.logging.Log;
import org.apache.commons.logging.LogFactory;
import org.hibernate.HibernateException;
import org.hibernate.Query;
import org.hibernate.Session;
import org.springframework.orm.hibernate3.HibernateCallback;
import org.springframework.orm.hibernate3.support.HibernateDaoSupport;

import util.MailSenderInfo;
import util.PageBean;
import util.SimpleMailSender;

public class ByEmailWeekDaoImp extends HibernateDaoSupport implements ByEmailWeekDao {
	private static final Log log = LogFactory.getLog(ByEmailWeekDaoImp.class);

	@SuppressWarnings("unchecked")
	public void execute() {// 每周执行一次
		try {
			Map<String, String> map = null;
			List list = queryHCByEmail(map);
			JSONArray json = JSONArray.fromObject(list);
			rptHCByEmail(json);
		} catch (Exception ex) {
			ex.printStackTrace();
		}
	}

	// 获得代理商报表
	@SuppressWarnings("unchecked")
	public List<Object[]> queryHCByEmail(final Map<String, String> map) {

		return (List<Object[]>) this.getHibernateTemplate().execute(
				new HibernateCallback() {
					public List<Object[]> doInHibernate(Session session)
							throws HibernateException, SQLException {
						StringBuilder sb = new StringBuilder();
						if (null == map) {
							Calendar c = Calendar.getInstance();
							c.set(Calendar.MONTH, Calendar.MONTH - 1);
							sb.append("select SRPTABLE1.traderid as '主键',SRPTABLE1.name as '客户名称',SRPTABLE4.goodsid as '货品ID',isnull(convert(varchar(100),SRPTABLE7.name),'') as '货品名称',isnull(convert(varchar(100),convert(int,Sum(SRPTABLE4.quantity))),'') as '基本数量',isnull(convert(varchar(100),max(SRPTABLE2.billdate),23),'') as '最近订货日期',isnull(convert(varchar(100),datediff(dd,max(SRPTABLE2.billdate),getdate())),'') as '距今',isnull(convert(varchar(100),convert(decimal(18,2),Sum(SRPTABLE4.quantity)/(datediff(dd,min(SRPTABLE2.billdate),getdate())))),'') as '日均消耗',isnull(convert(varchar(100),SRPTABLE9.quantity),'') as '标准日均消耗' ");
							sb.append("from srv_lnk_9.SD65511_XYDYERP.dbo.l_trader SRPTABLE1 ");
							sb.append("Left Join srv_lnk_9.SD65511_XYDYERP.dbo.s_sale SRPTABLE2 on SRPTABLE2.traderid = SRPTABLE1.traderid ");
							sb.append("left join srv_lnk_9.SD65511_XYDYERP.dbo.l_trader SRPTABLE3 on SRPTABLE2.traderid=SRPTABLE3.traderid ");
							sb.append("Left Join srv_lnk_9.SD65511_XYDYERP.dbo.s_saledetail SRPTABLE4 on SRPTABLE4.billid = SRPTABLE2.billid ");
							sb.append("left join srv_lnk_9.SD65511_XYDYERP.dbo.l_goodsunit SRPTABLE5 on SRPTABLE4.goodsid=SRPTABLE5.goodsid and SRPTABLE5.isbase=1 left join srv_lnk_9.SD65511_XYDYERP.dbo.l_goodsunit SRPTABLE6 on SRPTABLE4.goodsid=SRPTABLE6.goodsid and SRPTABLE6.unittype=1 ");
							sb.append("Left Join srv_lnk_9.SD65511_XYDYERP.dbo.l_goods SRPTABLE7 on SRPTABLE7.goodsid = SRPTABLE4.goodsid ");
							sb.append("left join srv_lnk_9.SD65511_XYDYERP.dbo.crm_affixinfo SRPTABLE8 on SRPTABLE7.affixinfoid=SRPTABLE8.id ");
							sb.append("left join srv_lnk_9.SD65511_XYDYERP.dbo.xydy_materialref SRPTABLE9 on SRPTABLE9.traderid = SRPTABLE1.traderid and SRPTABLE9.goodsid = SRPTABLE4.goodsid ");
							sb.append("where SRPTABLE4.goodsid in (13,14,15,47,48,57) or SRPTABLE4.goodsid is null and SRPTABLE1.traderid >0 ");
						    sb.append("Group By SRPTABLE1.traderid,SRPTABLE1.name,SRPTABLE4.goodsid,SRPTABLE7.name,SRPTABLE9.quantity");
						}
						Query query = session.createSQLQuery(sb.toString());
						return query.list();
					}
				});

	}

	// 通知财务部邮件
	public void rptHCByEmail(JSONArray info) {
		MailSenderInfo mailInfo = new MailSenderInfo();
		mailInfo.setMailServerHost("smtp.xydy-pas.cn");
		mailInfo.setMailServerPort("25");
		mailInfo.setValidate(true);
		mailInfo.setUserName("bridge.wang@xydy-pas.cn");
		mailInfo.setPassword("Bx2820698");
		mailInfo.setFromAddress("bridge.wang@xydy-pas.cn");
		// mailInfo.setToAddress("627095568@qq.com");
		String to[] = { "627095568@qq.com" };
		// String to[] = { "helen.zhang@xydy-pas.cn",
		// "mark.li@xydy-pas.cn","aircraft.dong@xydy-pas.cn" };
		mailInfo.setToAddresses(to);
		SimpleDateFormat sdf = new SimpleDateFormat("yyyy年MM月dd日");
		Calendar c = Calendar.getInstance();
		c.set(Calendar.MONTH, Calendar.MONTH - 1);
		String last = sdf.format(c.getTime());
		String now = sdf.format(new Date(System.currentTimeMillis()));
		mailInfo.setSubject("客户耗材消耗汇总(" + now + ")");
		List arrList = JSONArray.toList(info);
		String html = "<!DOCTYPE html>";
		html += "<html><head><meta http-equiv=\"Content-Type\" content=\"text/html; charset=UTF-8\">";
		html += "<title>Insert title here</title>";
		html += "</head><body>";
		html += "<div style=\"width:1000px;height:400px;margin:50px auto;\">";
		html += "<table border=\"1\" cellspacing=\"0\">";
		html += "<tr><td><strong>客户名称</strong></td><td><strong>货品名称</strong></td><td><strong>数量</strong></td><td style=\"width=100px\"><strong>最近订单日期</strong></td><td><strong>距今(天)</strong></td><td><strong>日均消耗(卷/天)</strong></td><td><strong>历史日均消耗(卷/天)</strong></td></tr>";
		for (int i = 0; i < arrList.size(); i++) {
			String arrStr = arrList.get(i).toString();
			String[] detail = arrStr.substring(1, arrStr.length() - 1).split(
					",");
			html += "<tr>";
			html += "<td>" + detail[1] + "</td>";
			html += "<td>" + detail[3] + "</td>";
			html += "<td>" + detail[4] + "</td>";
			html += "<td>" + detail[5] + "</td>";
			html += "<td>" + detail[6] + "</td>";
			html += "<td>" + detail[7] + "</td>";
			html += "<td>" + detail[8] + "</td>";
			html += "</tr>";
		}
		html += "</table>";
		html += "</div>";
		html += "</body></html>";
		mailInfo.setContent(html);
		SimpleMailSender sms = new SimpleMailSender();
		// sms.se\ndTextMail(mailInfo);
		// sms.sendHtmlMail(mailInfo);
		sms.sendHtmlMails(mailInfo);
	}
}