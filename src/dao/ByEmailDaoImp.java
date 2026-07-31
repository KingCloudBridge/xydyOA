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

public class ByEmailDaoImp extends HibernateDaoSupport implements ByEmailDao {
	private static final Log log = LogFactory.getLog(ByEmailDaoImp.class);

	@SuppressWarnings("unchecked")
	public void execute() {// 每月执行一次
		try {
			Map<String, String> map = null;
			List list = queryHKByEmail(map);
			JSONArray json = JSONArray.fromObject(list);
			rptHKByEmail(json);
			list = queryKCHZByEmail(map);
			json = JSONArray.fromObject(list);
			rptKCHZByByEmail(json);
			list = queryKCMXByEmail(map);
			json = JSONArray.fromObject(list);
			rptKCMXByEmail(json);
		} catch (Exception ex) {
			ex.printStackTrace();
		}
	}

	// 获得代理商报表
	@SuppressWarnings("unchecked")
	public List<Object[]> queryHKByEmail(final Map<String, String> map) {

		return (List<Object[]>) this.getHibernateTemplate().execute(
				new HibernateCallback() {
					public List<Object[]> doInHibernate(Session session)
							throws HibernateException, SQLException {
						StringBuilder sb = new StringBuilder();
						if (null == map) {
							Calendar c = Calendar.getInstance();
							c.set(Calendar.MONTH, Calendar.MONTH - 1);
							sb
									.append("exec sp_executesql N'exec srv_lnk_9.SD65511_XYDYERP.dbo.rpt_DSaleInvoice_Trader_ForEmail @P1,@P2,@P3,@P4',N'@P1 varchar(20),@P2 varchar(20),@P3 varchar(4000),@P4 int','"
											+ new SimpleDateFormat("yyyy-MM-dd")
													.format(c.getTime())
											+ "','"
											+ new SimpleDateFormat("yyyy-MM-dd")
													.format(new Date(
															System
																	.currentTimeMillis()))
											+ "','(m.moneyid=0) and  1=1',0");
						}
						Query query = session.createSQLQuery(sb.toString());
						return query.list();
					}
				});

	}

	// 通知财务部邮件
	public void rptHKByEmail(JSONArray info) {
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
		mailInfo.setSubject("客户回款汇总(" + last + "-" + now + ")");
		List arrList = JSONArray.toList(info);
		String html = "<!DOCTYPE html>";
		html += "<html><head><meta http-equiv=\"Content-Type\" content=\"text/html; charset=UTF-8\">";
		html += "<title>Insert title here</title>";
		html += "</head><body>";
		html += "<div style=\"width:800px;height:400px;margin:50px auto;\">";
		html += "<table border=\"1\" cellspacing=\"0\">";
		html += "<tr><td><strong>客户名称</strong></td><td><strong>日期</strong></td><td style=\"width=100px\"><strong>合同编号</strong></td><td><strong>单据金额</strong></td><td><strong>开票金额</strong></td><td><strong>未开票金额</strong></td><td><strong>已结算金额</strong></td><td><strong>未结算金额</strong></td></tr>";
		for (int i = 0; i < arrList.size(); i++) {
			String arrStr = arrList.get(i).toString();
			String[] detail = arrStr.substring(1, arrStr.length() - 1).split(
					",");
			html += "<tr>";
			html += "<td>" + detail[0] + "</td>";
			html += "<td>" + detail[1] + "</td>";
			html += "<td>" + detail[2] + "</td>";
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

	// 获得机器设备库存汇总表
	@SuppressWarnings("unchecked")
	public List<Object[]> queryKCHZByEmail(final Map<String, String> map) {

		return (List<Object[]>) this.getHibernateTemplate().execute(
				new HibernateCallback() {
					public List<Object[]> doInHibernate(Session session)
							throws HibernateException, SQLException {
						StringBuilder sb = new StringBuilder();
						if (null == map) {
							sb
									.append("exec sp_executesql N'exec srv_lnk_9.SD65511_XYDYERP.dbo.rpt_MastStoreBudgetRpt_ForEmail @P1,@P2,@P3,@P4,@P5,@P6,@P7',N'@P1 varchar(20),@P2 varchar(4000),@P3 int,@P4 int,@P5 int,@P6 varchar(50),@P7 int','"
											+ new SimpleDateFormat("yyyy-MM-dd")
													.format(new Date(
															System
																	.currentTimeMillis()))
											+ "','(D.GoodsID in(Select G.GoodsID From L_Goods G Left Outer Join L_GoodsType GT On G.GDTypeID=GT.GDTypeID Where GT.LCODE = ''010401''))',1,0,0,'brandname',0");
						}
						Query query = session.createSQLQuery(sb.toString());
						return query.list();
					}
				});

	}

	// 邮件
	public void rptKCHZByByEmail(JSONArray info) {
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
		mailInfo.setSubject("机器设备库存汇总(" + now + ")");
		List arrList = JSONArray.toList(info);
		String html = "<!DOCTYPE html>";
		html += "<html><head><meta http-equiv=\"Content-Type\" content=\"text/html; charset=UTF-8\">";
		html += "<title>Insert title here</title>";
		html += "</head><body>";
		html += "<div style=\"width:800px;height:400px;margin:50px auto;\">";
		html += "<table border=\"1\" cellspacing=\"0\">";
		html += "<tr><td><strong>货品名称</strong></td><td><strong>当前库存</strong></td><td><strong>采购在订</strong></td><td><strong>销售在订</strong></td><td><strong>预测库存</strong></td></tr>";
		for (int i = 0; i < arrList.size(); i++) {
			String arrStr = arrList.get(i).toString();
			String[] detail = arrStr.substring(1, arrStr.length() - 1).split(
					",");
			html += "<tr>";
			html += "<td>" + detail[1] + "</td>";
			html += "<td>" + detail[5] + "</td>";
			html += "<td>" + detail[6] + "</td>";
			html += "<td>" + detail[7] + "</td>";
			html += "<td>" + detail[10] + "</td>";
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

	// 机器设备库存明细汇总表(片剂、粉剂)
	@SuppressWarnings("unchecked")
	public List<Object[]> queryKCMXByEmail(final Map<String, String> map) {

		return (List<Object[]>) this.getHibernateTemplate().execute(
				new HibernateCallback() {
					public List<Object[]> doInHibernate(Session session)
							throws HibernateException, SQLException {
						StringBuilder sb = new StringBuilder();
						if (null == map) {
							sb
									.append("exec sp_executesql N'exec srv_lnk_9.SD65511_XYDYERP.dbo.rpt_DetailStoreRpt_ForEmail @P1,@P2,@P3,@P4,@P5,@P6,@P7',N'@P1 varchar(20),@P2 varchar(20),@P3 varchar(4000),@P4 int,@P5 int,@P6 int,@P7 int','2016-08-01','"
											+ new SimpleDateFormat("yyyy-MM-dd")
													.format(new Date(
															System
																	.currentTimeMillis()))
											+ "','(D.GoodsID in(Select G.GoodsID From L_Goods G Left Outer Join L_GoodsType GT On G.GDTypeID=GT.GDTypeID Where GT.LCODE LIKE ''0104%''))',0,0,0,0");
						}
						Query query = session.createSQLQuery(sb.toString());
						return query.list();
					}
				});

	}

	// 机器设备库存明细表
	public void rptKCMXByEmail(JSONArray info) {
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
		// Calendar c = Calendar.getInstance();
		// c.set(Calendar.MONTH, Calendar.MONTH - 1);
		// String last = sdf.format(c.getTime());
		String now = sdf.format(new Date(System.currentTimeMillis()));
		mailInfo.setSubject("机器设备库存明细(" + now + ")");
		List arrList = JSONArray.toList(info);
		String html = "<!DOCTYPE html>";
		html += "<html><head><meta http-equiv=\"Content-Type\" content=\"text/html; charset=UTF-8\">";
		html += "<title>Insert title here</title>";
		html += "</head><body>";
		html += "<div style=\"width:800px;height:400px;margin:50px auto;\">";
		html += "<table border=\"1\" cellspacing=\"0\">";
		html += "<tr><td><strong>单据号</strong></td><td><strong>单据类型</strong></td><td><strong>单据日期</strong></td><td><strong>收入数量</strong></td><td><strong>发出数量</strong></td><td><strong>结存数量</strong></td><td><strong>备注</strong></td></tr>";
		for (int i = 0; i < arrList.size(); i++) {
			String arrStr = arrList.get(i).toString();
			String[] detail = arrStr.substring(1, arrStr.length() - 1).split(
					",");
			html += "<tr>";
			html += "<td>" + detail[1] + "</td>";
			html += "<td>" + detail[2] + "</td>";
			html += "<td>" + detail[3] + "</td>";
			html += "<td>" + detail[6] + "</td>";
			html += "<td>" + detail[8] + "</td>";
			html += "<td>" + detail[10] + "</td>";
			html += "<td>" + detail[19] + "</td>";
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