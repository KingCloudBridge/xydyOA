package dao;

import java.sql.SQLException;
import java.util.List;

import market.*;

import org.apache.commons.logging.Log;
import org.apache.commons.logging.LogFactory;
import org.hibernate.HibernateException;
import org.hibernate.Query;
import org.hibernate.Session;
import org.springframework.orm.hibernate3.HibernateCallback;
import org.springframework.orm.hibernate3.support.HibernateDaoSupport;

import util.PageBean;

public class MarketDaoImp extends HibernateDaoSupport implements MarketDao
{
	private static final Log log = LogFactory.getLog(MarketDaoImp.class);

	/**
	 * 标书编写 / 项目进度明细(附件、费用)
	 * 
	 * @author Pumbaa
	 * @2015-6-10 11:30:03
	 */
	// 获得标书列表(分页+条件)
	@SuppressWarnings("unchecked")
	public PageBean getProjectBidPage(final int pageSize, final int pageNo,final String prjcode,final String fromdate,final String thrudate)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session)throws HibernateException, SQLException
			{
				String sql="SELECT serial_no,bid_emp,bid_emp_name,area ,pre_link,pro_name,agecy,quantity,pre_amount" +
						",buy_start,buy_end,start_time,param_prefer,submit_date,hit_link,hit_company,brand" +
						",total_price,hit_quantity,price,model,explanation,discard,finish_date,NULL AS hit_notify_attachment,file_name" +
						" FROM dbo.project_bid pb where 1=1";
				String condition="";
				if(fromdate!=null && !fromdate.equals(""))
					condition+=" and pb.start_time >= '"+fromdate.substring(0, 10)+" 00:00:00'";
				if(thrudate!=null && !thrudate.equals(""))
					condition+=" and pb.start_time <= '"+thrudate.substring(0, 10)+" 23:59:59'";
				log.info("sql+condition="+sql+condition);
				Query query = session.createSQLQuery(sql+condition);
				
				List list = query.setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery("SELECT COUNT(*) FROM project_bid pb where 1=1"+condition).uniqueResult().toString())).intValue();
				return new PageBean(totalProperty, list);
			}
		});
	}

	// 根据主键获取唯一记录
	public ProjectBid getProjectBidById(String serialNo)
	{
		//return (ProjectBid) this.getHibernateTemplate().find("from market.ProjectBid where prj_code= '"+pbcode+"' and bid_times = "+pbtimes).get(0);
		return this.getHibernateTemplate().get(ProjectBid.class, serialNo);
	}
	
	// 增加标书信息
	public boolean saveProjectBid(ProjectBid pb)
	{
		boolean flag = false;
		log.info("正在保存ProjectBid对象...................");
		try
		{
			this.getHibernateTemplate().save(pb);
			log.info("保存成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("保存对象ProjectBid有异常抛出...................");
			flag = false;
		}
		return flag;
	}

	// 修改标书信息
	public boolean updateProjectBid(ProjectBid pb)
	{
		boolean flag = false;
		log.info("正在修改对象ProjectBid.........");
		try
		{
			this.getHibernateTemplate().update(pb);
			log.info("修改成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			flag = false;
			log.info("修改ProjectBid抛出了异常...................");
		}
		return flag;
	}

	// 删除标书信息
	public boolean delProjectBid(ProjectBid pb)
	{
		boolean flag = false;
		log.info("正在删除ProjectBid....................");
		try
		{
			this.getHibernateTemplate().delete(pb);
			log.info("删除成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("删除ProjectBid抛出了异常...................");
			flag = false;
		}
		return flag;
	}
	
	// 获得项目进度明细列表(分页+条件)
	@SuppressWarnings("unchecked")
	public PageBean getProjectRecordPage(final int pageSize, final int pageNo,final String prjcode)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session)throws HibernateException, SQLException
			{
				String sql="SELECT pr.[record_id], pr.[prj_code], pr.[record_time], pr.[record_emp], pr.[record_content], pr.[record_source], pr.[event_type], pr.[event_data], pr.[event_time], pr.[event_desc], pr.[group_member_info], pr.[task_id], pr.[status],pr.[last_message_time], pr.[message_frequency], pr.[frequency_flag], pr.[message_status], projectinfo.[prj_name] as [prj_code_ref], employee.[name] as [record_emp_ref], eventtype.[name] as [event_type_ref], projecttask.[task_title] as [task_id_ref] FROM  dbo.[project_record] pr left join dbo.c_project_info projectinfo on pr.[prj_code] = projectinfo.[prj_code] left join dbo.xt_employee employee on pr.[record_emp] = employee.[code] left join dbo.c_event_type eventtype on pr.[event_type] = eventtype.[code] left join dbo.project_task projecttask on pr.[task_id] = projecttask.task_id where pr.[status] = '1'";
				String condition="";
				if(prjcode!=null && !prjcode.equals(""))
					condition+=" and pr.[prj_code] = '"+prjcode+"'";
				
				Query query = session.createSQLQuery(sql+condition);
				
				List list = query.setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery("SELECT COUNT(prj_code) FROM dbo.[project_record] pr where pr.[status] = '1'"+condition).uniqueResult().toString())).intValue();
				return new PageBean(totalProperty, list);
			}
		});
	}

	// 根据主键获取唯一记录
	public ProjectRecord getProjectRecordById(String prjcode,String recordid)
	{
		return (ProjectRecord) this.getHibernateTemplate().find("from market.ProjectRecord where prj_code= '"+prjcode+"' and record_id = "+recordid).get(0);
	}
	
	// 增加项目进度明细信息
	public boolean saveProjectRecord(ProjectRecord pr)
	{
		boolean flag = false;
		log.info("正在保存ProjectRecord对象...................");
		try
		{
			this.getHibernateTemplate().save(pr);
			log.info("保存成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("保存对象ProjectRecord有异常抛出...................");
			flag = false;
		}
		return flag;
	}

	// 修改项目进度明细信息
	public boolean updateProjectRecord(ProjectRecord pr)
	{
		boolean flag = false;
		log.info("正在修改对象ProjectRecord.........");
		try
		{
			this.getHibernateTemplate().update(pr);
			log.info("修改成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			flag = false;
			log.info("修改ProjectRecord抛出了异常...................");
		}
		return flag;
	}

	// 删除项目进度明细信息
	public boolean delProjectRecord(ProjectRecord pr)
	{
		boolean flag = false;
		log.info("正在删除ProjectRecord....................");
		try
		{
			this.getHibernateTemplate().delete(pr);
			log.info("删除成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("删除ProjectRecord抛出了异常...................");
			flag = false;
		}
		return flag;
	}
	
	//获得项目进度明细附件列表
	@SuppressWarnings("unchecked")
	public List<ProjectRecordAttachment> getProjectRecordAttachmentListByCode(final String recordid)
	{
		return (List<ProjectRecordAttachment>) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public List<ProjectRecordAttachment> doInHibernate(Session session)throws HibernateException, SQLException
			{
				List<ProjectRecordAttachment> list = session.createSQLQuery("SELECT [record_id], [attach_id], [attach_title], [file_name], [file_type], null as [file_content] FROM dbo.[project_record_attachment] where [record_id] = '"+recordid+"'").list();
				return list;
			}
		});
	}
	
	//根据id获得项目进度明细附件
	public ProjectRecordAttachment getProjectRecordAttachmentByIds(String recordid,String attachid)
	{
		return (ProjectRecordAttachment) this.getHibernateTemplate().find("from market.ProjectRecordAttachment where record_id= "+recordid+" and attach_id = "+attachid).get(0);
	}
	
	//添加项目进度明细附件
	public boolean saveProjectRecordAttachment(ProjectRecordAttachment pra)
	{
		boolean flag = false;
		log.info("正在保存ProjectRecordAttachment对象...................");
		try
		{
			this.getHibernateTemplate().save(pra);
			log.info("保存成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("保存对象ProjectRecordAttachment有异常抛出...................");
			flag = false;
		}
		return flag;
	}
	
	//删除项目进度明细附件
	public boolean delProjectRecordAttachment(ProjectRecordAttachment pra)
	{
		boolean flag = false;
		log.info("正在删除ProjectRecordAttachment....................");
		try
		{
			this.getHibernateTemplate().delete(pra);
			log.info("删除成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("删除ProjectRecordAttachment抛出了异常...................");
			flag = false;
		}
		return flag;
	}
	
	//获得项目进度明细费用列表
	@SuppressWarnings("unchecked")
	public List<ProjectRecordCharge> getProjectRecordChargeListByCode(final String recordid)
	{
		return (List<ProjectRecordCharge>) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public List<ProjectRecordCharge> doInHibernate(Session session)throws HibernateException, SQLException
			{
				List<ProjectRecordCharge> list = session.createSQLQuery("SELECT [record_id], [charge_id], [amount_type], [amount], [amount_desc], [create_time] FROM dbo.[project_record_charge] where [record_id] = '"+recordid+"'").list();
				return list;
			}
		});
	}
	
	//根据id获得项目进度明细费用
	public ProjectRecordCharge getProjectRecordChargeByIds(String recordid,String chargeid)
	{
		return (ProjectRecordCharge) this.getHibernateTemplate().find("from market.ProjectRecordCharge where record_id= "+recordid+" and charge_id = "+chargeid).get(0);
	}
	
	//添加项目进度明细费用
	public boolean saveProjectRecordCharge(ProjectRecordCharge prc)
	{
		boolean flag = false;
		log.info("正在保存ProjectRecordCharge对象...................");
		try
		{
			this.getHibernateTemplate().save(prc);
			log.info("保存成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("保存对象ProjectRecordCharge有异常抛出...................");
			flag = false;
		}
		return flag;
	}
	
	//删除项目进度明细费用
	public boolean delProjectRecordCharge(ProjectRecordCharge prc)
	{
		boolean flag = false;
		log.info("正在删除ProjectRecordCharge....................");
		try
		{
			this.getHibernateTemplate().delete(prc);
			log.info("删除成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("删除ProjectRecordCharge抛出了异常...................");
			flag = false;
		}
		return flag;
	}
	/**
	 * Pumbaa END
	 */
	
	
	/**
	     * 代理商授权字典
	     * 
	     * @author Bridge
	     */

	    // 获取代理商授权信息
	    @SuppressWarnings("unchecked")
	    public List<AgencyAuth> getAgencyAuthList()
	    {
		return this.getHibernateTemplate().find("from AgencyAuth");
	    };

	    // 获得代理商授权列表(分页)
	   /* public PageBean getAgencyAuthInfo(final int pageSize, final int pageNo)
	    {
		return (PageBean) this.getHibernateTemplate().execute(
			new HibernateCallback()
			{
			    public PageBean doInHibernate(Session session)
				    throws HibernateException, SQLException
			    {
				List<Object[]> list = session
					.createSQLQuery(
						"select aa.agency_code,ca.agency_name,aa.prj_code,cpi.prj_name,aa.auth_type,aa.auth_bdate,aa.auth_edate,aa.auth_content,aa.auth_desc,aa.auth_img,aa.sign_emp,xe.name sign_emp_name,aa.sign_date,aa.delivery_info "
							+ "from agency_auth aa "
							+ "left join c_agency ca on aa.agency_code = ca.agency_code "
							+ "left join c_project_info cpi on aa.prj_code = cpi.prj_code "
							+ "left join xt_employee xe on aa.sign_emp = xe.code")
					.setFirstResult(pageNo).setMaxResults(pageSize)
					.list();
				int totalProperty = (Long.valueOf(session
					.createSQLQuery(
						"SELECT COUNT(*) FROM agency_auth")
					.uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			    }
			});
	    };
	*/
	    // 下载字典数据库图片
	    public AgencyAuth downloadAgencyAuthImg(String agency_code, String prj_code)
	    {
		return (AgencyAuth) this.getHibernateTemplate().find("from AgencyAuth where agency_code= '"+ agency_code + "' and prj_code = '" + prj_code+"'").get(0);
	    };

	    // 增加代理商授权信息
	    public boolean saveAgencyAuth(AgencyAuth aa)
	    {
		boolean flag = false;
		log.info("正在保存AgencyAuth对象...................");
		try
		{
		    this.getHibernateTemplate().save(aa);
		    log.info("保存成功！");
		    flag = true;
		} catch (Exception e)
		{
		    e.printStackTrace();
		    log.info("保存对象AgencyAuth有异常抛出...................");
		    flag = false;
		}
		return flag;
	    }

	    // 修改代理商授权
	    public boolean updateAgencyAuth(AgencyAuth aa)
	    {
		boolean flag = false;
		log.info("正在修改对象AgencyAuth.........");
		try
		{
		    this.getHibernateTemplate().update(aa);
		    log.info("修改成功！");
		    flag = true;
		} catch (Exception e)
		{
		    e.printStackTrace();
		    flag = false;
		    log.info("修改AgencyAuth抛出了异常...................");
		}
		return flag;
	    }

	    // 删除代理商授权
	    @SuppressWarnings("unchecked")
	    public boolean delAgencyAuth(final String agency_code, final String prj_code)
	    {
		getHibernateTemplate().execute(new HibernateCallback()
		{
		    @Override
		    public Object doInHibernate(Session session)
			    throws HibernateException, SQLException
		    {
			return session.createSQLQuery(
				"DELETE FROM agency_auth WHERE agency_code = '"
					+ agency_code + "' and prj_code = '" + prj_code
					+ "'").executeUpdate();
		    }
		});
		return true;
	    };

	    // 获得代理商授权+条件
	    @SuppressWarnings("unchecked")
	    public PageBean getAgencyAuthInfo(final int pageSize,final int pageNo,
		    final String agency_code, final String prj_code, final String sign_bdate,final String sign_edate)
	    {
		return (PageBean) this.getHibernateTemplate().execute(
			new HibernateCallback()
			{
			    public PageBean doInHibernate(Session session)
				    throws HibernateException, SQLException
			    {
				String sql = "select aa.agency_code,ca.agency_name,aa.prj_code,cpi.prj_name,aa.auth_type,aa.auth_bdate,aa.auth_edate,aa.auth_content,aa.auth_desc,aa.sign_emp,xe.name sign_emp_name,aa.sign_date,aa.delivery_info,xte.name request_emp_name,aa.request_date "
						+ "from agency_auth aa "
						+ "left join c_agency ca on aa.agency_code = ca.agency_code  "
						+ "left join c_project_info cpi on aa.prj_code = cpi.prj_code "
						+ "left join xt_employee xe on aa.sign_emp = xe.code "
						+" left join xt_employee xte on aa.request_emp = xte.code where 1=1 ";
				StringBuilder sb = new StringBuilder();
				if (agency_code != null && !agency_code.equals("")){
				    sb.append(" and aa.agency_code = '"+agency_code+"' ");
				}
				if (prj_code != null && !prj_code.equals("")){
				    sb.append(" and aa.prj_code = '"+prj_code+"' ");
				}
				if (sign_bdate != null && !sign_bdate.equals("")){
				    sb.append(" and sign_date >= '"+sign_bdate.substring(0, 10)+" 00:00:00' ");
				}
				if (sign_edate != null && !sign_edate.equals("")){
				    sb.append(" and sign_date <= '"+sign_edate.substring(0, 10)+" 23:59:59' ");
				}
				List<Object[]> list = session.createSQLQuery(
					(sql+sb).toString()).setFirstResult(pageNo)
					.setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session
					.createSQLQuery(
						"SELECT COUNT(*) FROM agency_auth aa where 1=1 "+sb)
					.uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			    }
			});
	    };
	    
	    public boolean belongAgecySys(final String agencyCode, final String projectCode)
		{
			return getHibernateTemplate().execute(new HibernateCallback<Boolean>()
			{
				@Override
				public Boolean doInHibernate(Session session) throws HibernateException, SQLException
				{
					Query query = session.getNamedQuery("getCountAgencyAuthByPrjCode");
					query.setString("agency_code", agencyCode);
					query.setString("prj_code", projectCode);
					int total = (Long.valueOf(query.uniqueResult().toString())).intValue();
					return (total > 0);
				}
			});
		}
	    /**
	     * 代理商授权字典DaoImp END
	     * 
	     */
}