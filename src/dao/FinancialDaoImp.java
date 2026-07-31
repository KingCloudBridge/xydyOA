package dao;

import java.math.BigDecimal;
import java.sql.SQLException;
import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;
import java.util.List;
import java.util.Map;

import net.sf.json.JSONArray;

import org.apache.commons.logging.Log;
import org.apache.commons.logging.LogFactory;
import org.hibernate.HibernateException;
import org.hibernate.Query;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.springframework.orm.hibernate3.HibernateCallback;
import org.springframework.orm.hibernate3.support.HibernateDaoSupport;

import util.MailSenderInfo;
import util.PageBean;
import util.SimpleMailSender;
import financial.AttendanceDetail;
import financial.AttendanceRecord;
import financial.BookHotel;
import financial.FYRemitAcct;
import financial.FYRemitClaim;


public class FinancialDaoImp extends HibernateDaoSupport implements FinancialDao
{
	private static final Log log = LogFactory.getLog(FinancialDaoImp.class);
	
	// 导出excel
	@SuppressWarnings("unchecked")
	public List<Object[]> getExcelTicketInfo(final Map<String, String> map){
		return (List<Object[]>) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public List<Object[]> doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sql = new StringBuilder();
				sql.append("SELECT emp_name,expect_time,occ_time,start_place,end_place,flight,price,b.name AS comfirm_emp,c.name AS approve_emp,mobile,purpose,memo,'' as sign ");
				
				sql.append("FROM dbo.book_ticket a LEFT JOIN dbo.xt_employee b ON a.du_confirm_emp = b.code ");
				sql.append("LEFT JOIN dbo.xt_employee c ON a.du_approve_emp = c.code ");
				sql.append("LEFT JOIN dbo.xt_employee d ON a.emp_code = d.code ");
				
				sql.append("WHERE fa_confirm_flag = '1' ");
				if (null != map.get("startDate") && !"".equals(map.get("startDate")))
				{
					sql.append(" AND a.occ_time >= '" + map.get("startDate") + "' ");
				}
				if (null != map.get("endDate") && !"".equals(map.get("endDate")))
				{
					sql.append(" AND a.occ_time <= '" + map.get("endDate") + "' ");
				}
				
				if (null != map.get("dept_code") && !"".equals(map.get("dept_code")))
				{
					sql.append(" and d.dept_code='" + map.get("dept_code") + "' ");
				}
				if (null != map.get("code") && !"".equals(map.get("code")))
				{
					sql.append(" and a.emp_code = '" + map.get("code") + "'");
				}
				sql.append("ORDER BY a.id DESC ");
				Query query = session.createSQLQuery(sql.toString());
				return query.list();
			}
		});
	}
	
	// 获得机票信息列表(分页)
	@SuppressWarnings("unchecked")
	public PageBean getTicketInfo( final int pageSize,final  int pageNo,  final Map<String, String> map){
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sql = new StringBuilder();
				StringBuilder sql1 = new StringBuilder();
				sql.append("SELECT emp_name,expect_time,occ_time,start_place,end_place,flight,price,b.name AS comfirm_emp,c.name AS approve_emp,mobile,purpose,memo ");
				sql.append("FROM dbo.book_ticket a LEFT JOIN dbo.xt_employee b ON a.du_confirm_emp = b.code ");
				sql.append("LEFT JOIN dbo.xt_employee c ON a.du_approve_emp = c.code ");
				sql.append("LEFT JOIN dbo.xt_employee d ON a.emp_code = d.code ");
				
				sql.append("WHERE fa_confirm_flag = '1' ");
				
				sql1.append("select COUNT(*) FROM dbo.book_ticket a LEFT JOIN dbo.xt_employee b ON a.du_confirm_emp = b.code ");
				sql1.append("LEFT JOIN dbo.xt_employee c ON a.du_approve_emp = c.code ");
				sql1.append("LEFT JOIN dbo.xt_employee d ON a.emp_code = d.code ");
				sql1.append("WHERE fa_confirm_flag = '1' ");
				
				if (null != map.get("startDate") && !"".equals(map.get("startDate")))
				{
					sql.append(" AND a.occ_time >= '" + map.get("startDate") + "' ");
					sql1.append(" AND a.occ_time >= '" + map.get("startDate") + "' ");
				}
				if (null != map.get("endDate") && !"".equals(map.get("endDate")))
				{
					sql.append(" AND a.occ_time <= '" + map.get("endDate") + "' ");
					sql1.append(" AND a.occ_time <= '" + map.get("endDate") + "' ");
				}
				
				if (null != map.get("dept_code") && !"".equals(map.get("dept_code")))
				{
					sql.append(" and d.dept_code='" + map.get("dept_code") + "' ");
					sql1.append(" and d.dept_code='" + map.get("dept_code") + "' ");
				}
				if (null != map.get("code") && !"".equals(map.get("code")))
				{
					sql.append(" and a.emp_code = '" + map.get("code") + "'");
					sql1.append(" and a.emp_code ='" + map.get("code") + "'");
				}
				sql.append("ORDER BY a.id DESC ");
				List<Object[]> list = session.createSQLQuery(sql.toString()).setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery(sql1.toString()).uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	@SuppressWarnings("unchecked")
	public PageBean getAttendanceRecord(final int pageSize, final int pageNo)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				List<Object[]> list = session.createSQLQuery("SELECT b.name AS emp_name,a.* FROM attendance_record a LEFT JOIN dbo.xt_employee b ON a.emp_code = b.code ORDER BY id")
						.setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery("SELECT COUNT(*) FROM attendance_record a LEFT JOIN dbo.xt_employee b ON a.emp_code = b.code")
						.uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
	}
	@SuppressWarnings("unchecked")
	public PageBean getRemitAcctRecord(final int pageSize, final int pageNo,final Map<String, String> map)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sql = new StringBuilder();
				StringBuilder sqlCnt = new StringBuilder();
				sql.append("SELECT * FROM dbo.fy_remit_acct a WHERE 1=1 ");
				sqlCnt.append("SELECT COUNT(*) FROM dbo.fy_remit_acct a WHERE 1=1 ");
				
				if (null != map.get("company") && !"".equals(map.get("company")))
				{
					sql.append(" and a.remit_company like '%" + map.get("company") + "%' ");
					sqlCnt.append(" and a.remit_company like '%" + map.get("company") + "%' ");
				}
				if (null != map.get("startDate") && !"".equals(map.get("startDate")))
				{
					sql.append(" and a.pay_time >= '" + map.get("startDate") + "' ");
					sqlCnt.append(" and a.pay_time >= '" + map.get("startDate") + "' ");
				}
				if (null != map.get("endDate") && !"".equals(map.get("endDate")))
				{
					sql.append(" and a.pay_time <= '" + map.get("endDate") + "' ");
					sqlCnt.append(" and a.pay_time <= '" + map.get("endDate") + "' ");
				}
				
				if (null != map.get("status") && !"".equals(map.get("status"))&& !"A".equals(map.get("status")))
				{
					sql.append(" and a.status = '" + map.get("status") + "' ");
					sqlCnt.append(" and a.status = '" + map.get("status") + "' ");
				}
				if (null != map.get("code") && !"".equals(map.get("code")))
				{
					sql.append(" AND b.claim_code= '" + map.get("code") + "' ");
					sqlCnt.append(" AND b.claim_code= '" + map.get("code") + "' ");
				}
				sql.append(" ORDER BY a.remit_id DESC ");
				List<Object[]> list = session.createSQLQuery(sql.toString())
						.setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery(sqlCnt.toString())
						.uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
	}
	@SuppressWarnings("unchecked")
	public PageBean getRemitClaimRecord(final int pageSize, final int pageNo,final int remitId)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				List<Object[]> list = session.createSQLQuery("SELECT * FROM fy_remit_claim WHERE remit_id='"+remitId+"'  ORDER BY claim_id ")
						.setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery("SELECT COUNT(*) FROM fy_remit_claim WHERE remit_id='"+remitId+"' ")
						.uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
	}
	public FYRemitAcct getRemitAcct(int remitId){
		return getHibernateTemplate().get(FYRemitAcct.class, remitId);
	}
	public FYRemitAcct getRemitAcctByPayTime(final String payTime,final String acct,final BigDecimal inAmount,final String remark){
		return this.getHibernateTemplate().execute(
				new HibernateCallback<FYRemitAcct>() {
					public FYRemitAcct doInHibernate(Session session)
							throws HibernateException, SQLException {
						String sb = "From FYRemitAcct  where pay_time = '"+payTime+"' and remit_acct= '"+acct+"'  and in_amount= "+inAmount+" and remark= '"+remark+"' ";
						return (FYRemitAcct) session.createQuery(sb)
								.uniqueResult();
					}

				});
	}
	// 撤销回款确认
	@SuppressWarnings("unchecked")
	public Integer updateClaim(final Integer claimId)
	{
		return (Integer) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public Integer doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = "UPDATE  fy_remit_claim SET claim_status='0' WHERE claim_id = " + claimId + "";
				Query query = session.createSQLQuery(sql);
				
				int flag = query.executeUpdate();
				return flag;
			}
		});
	}
	//根据主键获取回款认领对象
	public FYRemitClaim getRemitClaim(int claimId){
		return getHibernateTemplate().get(FYRemitClaim.class, claimId);
	}
	
	public void saveAttendance(AttendanceRecord record)
	{
		getHibernateTemplate().save(record);
	}
	public void saveOrUpateRemitAcct(FYRemitAcct record)
	{
		getHibernateTemplate().saveOrUpdate(record);
	}
	public void saveOrUpateRemitClaim(FYRemitClaim claim)
	{
		getHibernateTemplate().saveOrUpdate(claim);
	}
	public void deleteRemitClaim(FYRemitClaim claim){
		getHibernateTemplate().delete(claim);
	}
	//删除回款信息
	public Boolean deleteRemitAcct(final int remitId){
		return this.getHibernateTemplate().execute(new HibernateCallback<Boolean>()
				{
					public Boolean doInHibernate(Session session) throws HibernateException, SQLException
					{
						int rows = session.createSQLQuery("delete fy_remit_acct WHERE remit_id="+remitId).executeUpdate();
						if (rows > 0)
						{
							return true;
						} else
						{
							return false;
						}
					}
				});
	}
	public void updateAttendance(AttendanceRecord record)
	{
		getHibernateTemplate().update(record);
	}
	
	public void delAttendance(AttendanceRecord record)
	{
		getHibernateTemplate().delete(record);
	}
	
	public boolean delAllRecord()
	{
		return this.getHibernateTemplate().execute(new HibernateCallback<Boolean>()
		{
			public Boolean doInHibernate(Session session) throws HibernateException, SQLException
			{
				int rows = session.createSQLQuery("delete attendance_record").executeUpdate();
				if (rows > 0)
				{
					return true;
				} else
				{
					return false;
				}
			}
		});
	}
	
	public boolean saveAttendanceDetail(final String empCode)
	{
		return this.getHibernateTemplate().execute(new HibernateCallback<Boolean>()
		{
			public Boolean doInHibernate(Session session) throws HibernateException, SQLException
			{
				int rows = session.createSQLQuery("INSERT INTO dbo.attendance_detail(emp_code) VALUES ('" + empCode + "')").executeUpdate();
				if (rows > 0)
				{
					return true;
				} else
				{
					return false;
				}
			}
		});
	}
	public void saveClaim(FYRemitClaim claim)
	{
		getHibernateTemplate().save(claim);
	}
	public void insertAttendanceDetail(AttendanceDetail detail)
	{
		getHibernateTemplate().save(detail);
	}
	public void updateAttendanceDetail(AttendanceDetail detail)
	{
		getHibernateTemplate().update(detail);
	}
	
	public boolean delAttendanceDetail(final int id)
	{
		return this.getHibernateTemplate().execute(new HibernateCallback<Boolean>()
		{
			public Boolean doInHibernate(Session session) throws HibernateException, SQLException
			{
				int rows = session.createSQLQuery("delete dbo.attendance_detail where id = " + id + " ").executeUpdate();
				if (rows > 0)
				{
					return true;
				} else
				{
					return false;
				}
			}
		});
	}
	public boolean delAllDetail()
	{
		return this.getHibernateTemplate().execute(new HibernateCallback<Boolean>()
		{
			public Boolean doInHibernate(Session session) throws HibernateException, SQLException
			{
				int rows = session.createSQLQuery("delete dbo.attendance_detail").executeUpdate();
				if (rows > 0)
				{
					return true;
				} else
				{
					return false;
				}
			}
		});
	}
	@SuppressWarnings("unchecked")
	public PageBean getAttendanceDetail(final int pageSize, final int pageNo, final String empCode)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				List<Object[]> list = session.createSQLQuery(
						"SELECT b.name AS emp_name,a.* FROM dbo.attendance_detail a LEFT JOIN dbo.xt_employee b ON a.emp_code = b.code WHERE emp_code='" + empCode + "' ORDER BY month desc")
						.setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery(
						"SELECT count(*) FROM dbo.attendance_detail a LEFT JOIN dbo.xt_employee b ON a.emp_code = b.code WHERE emp_code='" + empCode + "'").uniqueResult().toString()))
						.intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	// 获得代理商报表
	@SuppressWarnings("unchecked")
	public List<Object[]> rptMSByClientRpt(final Map<String, String> map)
	{
		
		return (List<Object[]>) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public List<Object[]> doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				String hospName = "";
				if (null == map)
				{
					Calendar c = Calendar.getInstance();
					c.set(Calendar.MONTH, Calendar.MONTH - 3);
					sb
							.append("exec sp_executesql N'exec srv_lnk_9.SD65511_XYDYERP.dbo.rpt_MSByEmail @P1,@P2,@P3,@P4,@P5,@P6,@P7,@P8',N'@P1 varchar(20),@P2 varchar(20),@P3 varchar(4000),@P4 varchar(50),@P5 int,@P6 int,@P7 int,@P8 int','"
									+ new SimpleDateFormat("yyyy-MM-dd").format(c.getTime())
									+ "','"
									+ new SimpleDateFormat("yyyy-MM-dd").format(new Date(System.currentTimeMillis())) + "','(m.moneyid=0) and  1=1 " + hospName + " ',' ',0,0,1,0");
				} else if ((null == map.get("bdate") || "".equals(map.get("bdate"))) && (null == map.get("edate") || "".equals(map.get("edate"))))
				{
					// sb.append(" and a.hosp_code='" +
					// map.get("hosp_code")+"' ");
					// sb1.append(" and a.hosp_code='" +
					// map.get("hosp_code")+"' ");
					Calendar c = Calendar.getInstance();
					c.set(Calendar.MONTH, Calendar.MONTH - 3);
					map.put("bdate", new SimpleDateFormat("yyyy-MM-dd").format(c.getTime()));
					map.put("edate", new SimpleDateFormat("yyyy-MM-dd").format(new Date(System.currentTimeMillis())));
					sb
							.append("exec sp_executesql N'exec srv_lnk_9.SD65511_XYDYERP.dbo.rpt_MSByEmail @P1,@P2,@P3,@P4,@P5,@P6,@P7,@P8',N'@P1 varchar(20),@P2 varchar(20),@P3 varchar(4000),@P4 varchar(50),@P5 int,@P6 int,@P7 int,@P8 int','"
									+ map.get("bdate") + "','" + map.get("edate") + "','(m.moneyid=0) and  1=1 " + hospName + " ',' ',0,0,1,0");
				} else if (null != map.get("sname") && !"".equals(map.get("sname")))
				{
					hospName = " and (M.TraderID in(Select T.TraderID From L_Trader T Where T.Name = ''" + map.get("sname") + "'')) ";
					sb
							.append("exec sp_executesql N'exec srv_lnk_9.SD65511_XYDYERP.dbo.rpt_MSByEmail @P1,@P2,@P3,@P4,@P5,@P6,@P7,@P8',N'@P1 varchar(20),@P2 varchar(20),@P3 varchar(4000),@P4 varchar(50),@P5 int,@P6 int,@P7 int,@P8 int','"
									+ map.get("bdate") + "','" + map.get("edate") + "','(m.moneyid=0) and  1=1 " + hospName + " ',' ',0,0,0,0");
				} else
				{
					sb
							.append("exec sp_executesql N'exec srv_lnk_9.SD65511_XYDYERP.dbo.rpt_MSByEmail @P1,@P2,@P3,@P4,@P5,@P6,@P7,@P8',N'@P1 varchar(20),@P2 varchar(20),@P3 varchar(4000),@P4 varchar(50),@P5 int,@P6 int,@P7 int,@P8 int','"
									+ map.get("bdate") + "','" + map.get("edate") + "','(m.moneyid=0) and  1=1 " + hospName + " ',' ',0,0,1,0");
				}
				// List<Object[]> list =
				// session.createSQLQuery(sb.toString()).list();
				Query query = session.createSQLQuery(sb.toString());
				return query.list();
			}
		});
		
	}
	
	// 通知商务部邮件
	public void rptSWBByEmail(JSONArray info)
	{
		MailSenderInfo mailInfo = new MailSenderInfo();
		mailInfo.setMailServerHost("smtp.xydy-pas.cn");
		mailInfo.setMailServerPort("25");
		mailInfo.setValidate(true);
		mailInfo.setUserName("bridge.wang@xydy-pas.cn");
		mailInfo.setPassword("Bx2820698");
		mailInfo.setFromAddress("bridge.wang@xydy-pas.cn");
		// mailInfo.setToAddress("627095568@qq.com");
		String to[] = { "helen.zhang@xydy-pas.cn", "mark.li@xydy-pas.cn" };
		mailInfo.setToAddresses(to);
		SimpleDateFormat sdf = new SimpleDateFormat("yyyy年MM月dd日");
		Calendar c = Calendar.getInstance();
		c.set(Calendar.MONTH, Calendar.MONTH - 3);
		String last = sdf.format(c.getTime());
		String now = sdf.format(new Date(System.currentTimeMillis()));
		mailInfo.setSubject("销售开单汇总(" + last + "-" + now + ")");
		List arrList = JSONArray.toList(info);
		String html = "<!DOCTYPE html>";
		html += "<html><head><meta http-equiv=\"Content-Type\" content=\"text/html; charset=UTF-8\">";
		html += "<title>Insert title here</title>";
		html += "</head><body>";
		html += "<div style=\"width:600px;height:400px;margin:50px auto;\">";
		html += "<table border=\"1\" cellspacing=\"0\">";
		html += "起始时间：" + last + "&nbsp&nbsp终止时间：" + now;
		html += "<tr><td><strong>名称</strong></td><td><strong>销售金额</strong></td><td><strong>最后一次订单时间</strong></td><td><strong>距今(天)</strong></td></tr>";
		for (int i = 0; i < arrList.size(); i++)
		{
			String arrStr = arrList.get(i).toString();
			String[] detail = arrStr.substring(1, arrStr.length() - 1).split(",");
			html += "<tr>";
			html += "<td>" + detail[0] + "</td>";
			html += "<td>" + detail[1] + "</td>";
			html += "<td>" + detail[2] + "</td>";
			html += "<td>" + detail[3] + "</td>";
			html += "</tr>";
		}
		html += "</table>";
		html += "</div>";
		html += "</body></html>";
		mailInfo.setContent(html);
		SimpleMailSender sms = new SimpleMailSender();
		// sms.sendTextMail(mailInfo);
		// sms.sendHtmlMail(mailInfo);
		sms.sendHtmlMails(mailInfo);
	}
	
	//酒店预定
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getBookHotelList(final int pageSize, final int pageNo,final Map<String,String> map)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session)throws HibernateException, SQLException
			{
				StringBuilder sb1 = new StringBuilder();
				sb1.append("select count(1) from book_hotel where 1=1");
				StringBuilder sb = new StringBuilder();
				sb.append("SELECT [id],[emp_code],[emp_name],[city],[destination],[arrival_date],[leave_date],[live_days],[arrival_time],[live_persons],[receive_phone],[private_price],[remark],[occ_time],[hotel_name],[hotel_addr],[hotel_tel],[hotel_href],[hotel_room],[hotel_price],[breakfast_flag],[keep_time],[payment],[distance],[person_evaluation],[order_flag] FROM [xydy].[dbo].[book_hotel] where 1=1 ");
				if (null != map.get("emp_code") && !"".equals(map.get("emp_code")) )
				{
					sb.append(" and emp_code='" + map.get("emp_code")+"' ");
					sb1.append(" and emp_code='" + map.get("emp_code")+"' ");
				}
				if (null != map.get("arrival_time_begin") && !"".equals(map.get("arrival_time_begin")) )
				{
					sb.append(" and occ_time >='" + map.get("arrival_time_begin")+"' ");
					sb1.append(" and occ_time >='" + map.get("arrival_time_begin")+"' ");
				}
				if (null != map.get("arrival_time_end") && !"".equals(map.get("arrival_time_end")) )
				{
					sb.append(" and occ_time <='" + map.get("arrival_time_end")+"' ");
					sb1.append(" and occ_time <='" + map.get("arrival_time_end")+"' ");
				}
				if (null != map.get("order_flag") && !"".equals(map.get("order_flag")) )
				{
					sb.append(" and order_flag='" + map.get("order_flag")+"' ");
					sb1.append(" and order_flag='" + map.get("order_flag")+"' ");
				}
				sb.append("  order by occ_time desc ");
				List<Object[]> list = session.createSQLQuery(sb.toString()).setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery(sb1.toString()).uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
	
	}
	
	@Override
	public boolean updateBookHotelCheck(BookHotel bh) {
		boolean flag = false;
		log.info("正在修改BookHotel....................");
		try {
			this.getHibernateTemplate().update(bh);
			log.info("修改成功");
			flag = true;
		} catch (Exception e) {
			e.printStackTrace();
			log.info("修改BookHotel抛出了异常...................");
			flag = false;
		}
		return flag;
	}
	
	@Override
	public boolean cancelBookHotelCheck(final BookHotel bh) {

		return this.getHibernateTemplate().execute(
				new HibernateCallback<Boolean>() {
					public Boolean doInHibernate(Session session)
							throws HibernateException, SQLException {
						String sql = "update book_hotel set order_flag = 2 where id =  "+bh.getId()+" ";
						int rows = session.createSQLQuery(sql).executeUpdate();
						if (rows > 0) {
							return true;
						} else {
							return false;
						}
					}
				});

	}
	
//	public String getWeiChatNo(String code){
//		String sql = "select contact_weichat_no from xt_employee where code = '"+code+"'";
//		SQLQuery query = (SQLQuery) session.createSQLQuery(sb
//				.toString());
//	}
	
	
	@SuppressWarnings("unchecked")
	@Override
	public String getWeiChatNo(final String code) {
		return (String) this.getHibernateTemplate().execute(
				new HibernateCallback() {
					public String doInHibernate(Session session)
							throws HibernateException, SQLException {
						String sql = "select contact_weichat_no from xt_employee where code = '"+code+"'";
						SQLQuery query = (SQLQuery) session.createSQLQuery(sql);
						return query.uniqueResult().toString();
					}
				});
	}
}
