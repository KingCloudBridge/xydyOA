package dao;

import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import material.Supplier;

import org.apache.commons.lang.StringUtils;
import org.apache.commons.logging.Log;
import org.apache.commons.logging.LogFactory;
import org.hibernate.HibernateException;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.springframework.orm.hibernate3.HibernateCallback;
import org.springframework.orm.hibernate3.support.HibernateDaoSupport;

import util.PageBean;
import dictinfo.CAgency;
import dictinfo.CAgencyAddress;
import dictinfo.CAgencyContact;
import dictinfo.CAgencyEmployee;
import dictinfo.CAgencyQulification;
import dictinfo.CAgreement;
import dictinfo.CAuthority;
import dictinfo.CContacts;
import dictinfo.CContract;
import dictinfo.CContractAttachment;
import dictinfo.CEventType;
import dictinfo.CProjectInfo;
import dictinfo.CProjectTeamMember;
import dictinfo.XtDept;
import dictinfo.XtEmployee;
import dictinfo.YhDictCode;
import dictinfo.ZdProject;

public class ZdDaoImp extends HibernateDaoSupport implements ZdDao
{
	private static final Log	log	= LogFactory.getLog(ZdDaoImp.class);
	
	
	
	// 获得部门列表
	@SuppressWarnings("unchecked")
	public List<Supplier> getSupplierList()
	{
		return this.getHibernateTemplate().find("from material.Supplier");
	}
	public Supplier getSupplierInfo(final Integer id)
	{
		return this.getHibernateTemplate().get(Supplier.class, id);
	}
	// 获得部门信息列表(分页)
	@SuppressWarnings("unchecked")
	public PageBean getSupplierInfo(final int pageSize, final int pageNo)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				List<Object[]> list = session.createSQLQuery("SELECT * FROM m_supplier").setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery("SELECT COUNT(*) FROM m_supplier").uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	// 增加部门信息
	public boolean saveSupplier(Supplier zxl)
	{
		boolean flag = false;
		try
		{
			this.getHibernateTemplate().save(zxl);
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			flag = false;
		}
		return flag;
	}
	
	// 修改部门信息
	public boolean updateSupplier(Supplier zxl)
	{
		boolean flag = false;
		try
		{
			this.getHibernateTemplate().update(zxl);
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			flag = false;
		}
		return flag;
	}
	
	// 删除部门信息
	public boolean delSupplier(final Integer id)
	{
		return this.getHibernateTemplate().execute(new HibernateCallback<Boolean>()
		{
			public Boolean doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = "update m_supplier set deleted_flag='1' where id =" + id;
				int row = session.createSQLQuery(sql).executeUpdate();
				if (row > 0)
				{
					return true;
				} else
				{
					return false;
				}
			}
		});
	}
	
	
	
	// 获得产品列表
	@SuppressWarnings("unchecked")
	public List<ZdProject> getProjectList()
	{
		return this.getHibernateTemplate().find("from dictinfo.ZdProject");
	}
	public ZdProject getProjectInfo(final String code)
	{
		return this.getHibernateTemplate().get(ZdProject.class, code);
	}
	// 获得产品信息列表(分页)
	@SuppressWarnings("unchecked")
	public PageBean getProjectInfo(final int pageSize, final int pageNo)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				List<Object[]> list = session.createSQLQuery("SELECT * FROM zd_project").setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery("SELECT COUNT(*) FROM zd_project").uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	// 增加产品信息
	public boolean saveProject(ZdProject zp)
	{
		boolean flag = false;
		log.info("正在保存zd_project对象...................");
		try
		{
			this.getHibernateTemplate().save(zp);
			log.info("保存成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("保存对象zd_project有异常抛出...................");
			flag = false;
		}
		return flag;
	}
	
	// 修改产品信息
	public boolean updateProject(ZdProject zp)
	{
		boolean flag = false;
		log.info("正在修改对象zd_project.........");
		try
		{
			this.getHibernateTemplate().update(zp);
			log.info("修改成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			flag = false;
			log.info("修改zd_project抛出了异常...................");
		}
		return flag;
	}
	
	// 删除产品信息
	public boolean delProject(final String codes)
	{
		return this.getHibernateTemplate().execute(new HibernateCallback<Boolean>()
		{
			public Boolean doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = "update zd_project set deleted_flag='1' where code ='" + codes + "' ";
				int row = session.createSQLQuery(sql).executeUpdate();
				if (row > 0)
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
	public List<Object[]> getEmployeeList()
	{
		return (List<Object[]>) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public List<Object[]> doInHibernate(Session session) throws HibernateException, SQLException
			{
				List<Object[]> list = session.createSQLQuery("SELECT code,contact_weichat_no,name,dept_code from dbo.xt_employee").list();
				return list;
			}
		});
	}
	
	public XtEmployee getEmployee(final String code)
	{
		return this.getHibernateTemplate().get(XtEmployee.class, code);
	}
	
	// 获得员工信息列表(分页)
	@SuppressWarnings("unchecked")
	public PageBean getEmployeeInfo(final int pageSize, final int pageNo, final Map<String, String> map)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sql = new StringBuilder();
				StringBuilder sql1 = new StringBuilder();
				sql.append("SELECT e.code,e.name,e.py_code,e.deleted_flag,e.attendance_flag," + "e.region,e.gender,e.position,e.report_to,e.entry_date,e.dept_code,"
						+ "e.id_card_no,e.month_of_birth,e.trial_expiration_date,e.census_register,"
						+ "e.social_insurance_location,e.highest_education_degree,e.audit_level,e.certificate_gained," + "e.contact_mobile_phone,e.contact_weichat_no,e.contact_email,"
						+ "e.contract_copies,e.contract_has_confidentiality_agreement," + "e.contract_type,e.contract_expiration_date,e.contract_no1,"
						+ "e.contract_no2,e.contract_no3,e.entryinfo_has_personal_infomation," + "e.entryinfo_has_photo,e.entryinfo_has_residence_booklet,"
						+ "e.entryinfo_has_id_card,e.entryinfo_has_graduation_certificate," + "e.entryinfo_has_employee_booklet,e.entryinfo_has_dimission_certificate,"
						+ "e.entryinfo_has_trainee_agreement,e.notebook_receive_date,e.notebook_brand,"
						+ "e.notebook_model,e.asset_desktop_computer,e.asset_notebook,e.asset_mobile_network_card,"
						+ "e.asset_mobile_hdd,e.asset_mobile_phone,e.asset_business_card," + "e.asset_social_insurance_and_accumulation_fund_info,xe.name as report_to_ref,"
						+ "xd.name as dept_code_ref FROM dbo.xt_employee e LEFT JOIN dbo.xt_dept xd ON "
						+ "e.dept_code=xd.code LEFT JOIN dbo.xt_employee xe ON e.report_to=xe.code where 1=1 ");
				sql1.append("SELECT COUNT(*) FROM dbo.xt_employee e where 1=1 ");
				if (null != map.get("dept_code") && !"".equals(map.get("dept_code")))
				{
					sql.append(" and e.dept_code='" + map.get("dept_code") + "' ");
					sql1.append(" and e.dept_code='" + map.get("dept_code") + "' ");
				}
				if (null != map.get("month") && !"".equals(map.get("month")))
				{
					sql.append(" and SUBSTRING(e.id_card_no,11,2)= '" + map.get("month") + "' ");
					sql1.append(" and SUBSTRING(e.id_card_no,11,2)= '" + map.get("month") + "' ");
				}
				if (null != map.get("code") && !"".equals(map.get("code")))
				{
					sql.append(" and e.code = '" + map.get("code") + "'");
					sql1.append(" and e.code ='" + map.get("code") + "'");
				}
				if (null != map.get("cont_gender") && !"".equals(map.get("cont_gender")))
				{
					sql.append(" and e.gender = '" + map.get("cont_gender") + "' ");
					sql1.append(" and e.gender = '" + map.get("cont_gender") + "' ");
				}
				List<Object[]> list = session.createSQLQuery(sql.toString()).setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery(sql1.toString()).uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
	}
	//入职员工
	@SuppressWarnings("unchecked")
	public void saveEmployeeXYDY(final XtEmployee e){
		this.getHibernateTemplate().execute(new HibernateCallback()
				{
					public Object doInHibernate(Session session) throws HibernateException, SQLException
					{
						StringBuilder sb = new StringBuilder();
						sb.append("exec project_opname '" + e.getCode()+"'");
						sb.append(",'"+e.getRoleId()+"'");
						sb.append(",'"+e.getName()+"'");
						sb.append(",'"+e.getContact_email()+"'");
						sb.append(",'"+e.getContact_mobile_phone()+"'");
						sb.append(",'"+e.getDept_code()+"'");
						sb.append(",'"+e.getRegion()+"'");
						sb.append(",'1'");
						log.info("sb---"+sb.toString());
						session.createSQLQuery(sb.toString()).executeUpdate();
						return null;
						
					}
				});
	}
	public String getMaxCode(){
		return this.getHibernateTemplate().execute(new HibernateCallback<String>()
		{
			public String doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql="SELECT '00'+CAST(MAX(code)+1 AS VARCHAR(5)) FROM dbo.xt_employee";
				return (String)session.createSQLQuery(sql).uniqueResult();
				
			}
		});
	}
	// 增加员工信息
	public void saveEmployee(XtEmployee zxl)
	{
		getHibernateTemplate().save(zxl);
	}
	
	// 修改员工信息
	public void updateEmployee(XtEmployee zxl)
	{
		getHibernateTemplate().update(zxl);
		log.info("修改XtEmployee成功！");
	}
	//离职员工
	@SuppressWarnings("unchecked")
	public void delEmployeeXYDY(final XtEmployee e){
		this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public Object doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				sb.append("exec dbo.project_opname '"+e.getCode()+"','' ");
				sb.append(",'"+e.getName()+"'");
				sb.append(",'','','','','-1' ");
				log.info("sb---"+sb.toString());
				session.createSQLQuery(sb.toString()).executeUpdate();
				return null;
				
			}
		});
	}
	// 删除员工信息
	public boolean delEmployee(final String codes)
	{
		return this.getHibernateTemplate().execute(new HibernateCallback<Boolean>()
		{
			public Boolean doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = "update xt_employee set deleted_flag='1' where code ='" + codes + "' ";
				int row = session.createSQLQuery(sql).executeUpdate();
				if (row > 0)
				{
					return true;
				} else
				{
					return false;
				}
			}
		});
	}
	
	/**
	 * 通过名称查询员工
	 * 
	 * @param name
	 * @return
	 */
	public String getEmployeeByName(final String name)
	{
		return this.getHibernateTemplate().execute(new HibernateCallback<String>()
		{
			public String doInHibernate(Session session) throws HibernateException, SQLException
			{
				return (String) session.createSQLQuery("select code From xt_employee WHERE name like '%" + name + "%' ").uniqueResult();
				
			}
		});
	}
	
	// 获得部门列表
	@SuppressWarnings("unchecked")
	public List<XtDept> getDeptList()
	{
		return this.getHibernateTemplate().find("from dictinfo.XtDept");
	}
	
	// 获得部门信息列表(分页)
	@SuppressWarnings("unchecked")
	public PageBean getDeptInfo(final int pageSize, final int pageNo)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				List<Object[]> list = session.createSQLQuery("SELECT * FROM xt_dept").setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery("SELECT COUNT(*) FROM xt_dept").uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
	}
	public XtDept getDeptInfo(final String code)
	{
		return this.getHibernateTemplate().get(XtDept.class, code);
	}
	// 增加部门信息
	public boolean saveDept(XtDept zxl)
	{
		boolean flag = false;
		log.info("正在保存XtDept对象...................");
		try
		{
			this.getHibernateTemplate().save(zxl);
			log.info("保存成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("保存对象XtDept有异常抛出...................");
			flag = false;
		}
		return flag;
	}
	
	// 修改部门信息
	public boolean updateDept(XtDept zxl)
	{
		boolean flag = false;
		log.info("正在修改对象XtDept.........");
		try
		{
			this.getHibernateTemplate().update(zxl);
			log.info("修改成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			flag = false;
			log.info("修改XtDept抛出了异常...................");
		}
		return flag;
	}
	
	// 删除部门信息
	public boolean delDept(final String codes)
	{
		return this.getHibernateTemplate().execute(new HibernateCallback<Boolean>()
		{
			public Boolean doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = "update xt_dept set deleted_flag='1' where code ='" + codes + "' ";
				int row = session.createSQLQuery(sql).executeUpdate();
				if (row > 0)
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
	public PageBean getCProjectInfo(final int pageSize, final int pageNo, final Map<String, String> map)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				sb
						.append("SELECT distinct a.prj_code,a.prj_name,a.prj_alias,a.hosp_code,b.agency_name as hosp_name,a.agent_code,c.agency_name as agent_name,a.team_code,d.team_name,a.create_time,a.py_code,a.status,a.reg_flag ");
				sb.append("FROM dbo.c_project_info a LEFT JOIN dbo.c_agency b ON a.hosp_code=b.agency_code ");
				sb.append("LEFT JOIN dbo.c_agency c ON a.agent_code=c.agency_code LEFT JOIN dbo.c_project_team_member d ON a.team_code=d.team_code ");
				sb.append("WHERE a.status='1' ");
				
				StringBuilder sbt = new StringBuilder();
				sbt.append("SELECT COUNT(*) FROM c_project_info a WHERE a.status='1' ");
				
				if (null != map.get("reg_flag") && !"".equals(map.get("reg_flag")) && !"N".equals(map.get("reg_flag")))
				{
					sb.append(" AND a.reg_flag='" + map.get("reg_flag") + "'");
					sbt.append(" AND a.reg_flag='" + map.get("reg_flag") + "'");
				}
				if (null != map.get("startDate") && !"".equals(map.get("startDate")))
				{
					sb.append(" AND a.create_time>='" + map.get("startDate") + " 00:00:00'");
					sbt.append(" AND a.create_time>='" + map.get("startDate") + " 00:00:00'");
				}
				if (null != map.get("endDate") && !"".equals(map.get("endDate")))
				{
					sb.append(" AND a.create_time<='" + map.get("endDate") + " 23:59:59'");
					sbt.append(" AND a.create_time<='" + map.get("endDate") + " 23:59:59'");
				}
				List<Object[]> list = session.createSQLQuery(sb.toString()).setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery(sbt.toString()).uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	public boolean saveCProject(CProjectInfo cpi)
	{
		boolean flag = false;
		log.info("正在保存CProjectInfo对象...................");
		try
		{
			this.getHibernateTemplate().save(cpi);
			log.info("保存成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("保存对象CProjectInfo有异常抛出...................");
			flag = false;
		}
		return flag;
	}
	
	public boolean updateCProject(CProjectInfo cpi)
	{
		boolean flag = false;
		log.info("正在修改对象CProjectInfo.........");
		try
		{
			this.getHibernateTemplate().update(cpi);
			log.info("修改成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			flag = false;
			log.info("修改CProjectInfo抛出了异常...................");
		}
		return flag;
	}
	
	public boolean delCProject(final String codes)
	{
		return this.getHibernateTemplate().execute(new HibernateCallback<Boolean>()
		{
			public Boolean doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = "update c_project_info set status='0' where prj_code ='" + codes + "' ";
				int row = session.createSQLQuery(sql).executeUpdate();
				if (row > 0)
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
	public PageBean getCProjectTeamMemberInfo(final int pageSize, final int pageNo)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				sb.append("SELECT a.team_code,a.emp_code,b.name AS emp_name,a.team_name,a.role_desc,a.py_code,a.status ");
				sb.append("FROM dbo.c_project_team_member a LEFT JOIN dbo.xt_employee b ON a.emp_code=b.code ");
				sb.append("WHERE status='1' ");
				List<Object[]> list = session.createSQLQuery(sb.toString()).setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery("SELECT COUNT(*) FROM c_project_team_member WHERE status='1'").uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	@SuppressWarnings("unchecked")
	public PageBean getTeamMemberById(final int pageSize, final int pageNo, final String team_code)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				sb.append("SELECT a.team_code,a.emp_code,b.name AS emp_name,a.team_name,a.role_desc,a.py_code,a.status ");
				sb.append("FROM dbo.c_project_team_member a LEFT JOIN dbo.xt_employee b ON a.emp_code=b.code ");
				sb.append("WHERE status='1' and team_code='" + team_code + "' ");
				List<Object[]> list = session.createSQLQuery(sb.toString()).setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery("SELECT COUNT(*) FROM c_project_team_member WHERE status='1' and team_code='" + team_code + "'")
						.uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	public boolean saveCProjectTeamMember(CProjectTeamMember cptm)
	{
		boolean flag = false;
		log.info("正在保存CProjectTeamMember对象...................");
		try
		{
			this.getHibernateTemplate().save(cptm);
			log.info("保存成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("保存对象CProjectTeamMember有异常抛出...................");
			flag = false;
		}
		return flag;
	}
	
	public boolean updateCProjectTeamMember(final CProjectTeamMember cptm)
	{
		return this.getHibernateTemplate().execute(new HibernateCallback<Boolean>()
		{
			public Boolean doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = "update c_project_team_member set team_name='" + cptm.getTeam_name() + "',py_code='" + cptm.getPy_code() + "' where team_code ='"
						+ cptm.getTeam_code() + "' and status='1' ";
				int row = session.createSQLQuery(sql).executeUpdate();
				if (row > 0)
				{
					return true;
				} else
				{
					return false;
				}
			}
		});
	}
	
	public boolean delTeam(final String code)
	{
		return this.getHibernateTemplate().execute(new HibernateCallback<Boolean>()
		{
			public Boolean doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = "update c_project_team_member set status='0' where team_code ='" + code + "'";
				int row = session.createSQLQuery(sql).executeUpdate();
				if (row > 0)
				{
					return true;
				} else
				{
					return false;
				}
			}
		});
	}
	
	public boolean delCProjectTeamMember(CProjectTeamMember cptm)
	{
		boolean flag = false;
		log.info("正在删除CProjectTeamMember....................");
		try
		{
			this.getHibernateTemplate().delete(cptm);
			log.info("删除成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("删除CProjectTeamMember抛出了异常...................");
			flag = false;
		}
		return flag;
	}
	
	/**
	 * 联系人、合同、代理协议字典DaoImp
	 * 
	 * @author Pumbaa
	 * @2015-5-18 10:47:12
	 */
	// 获得联系人列表(分页)
	@SuppressWarnings("unchecked")
	public PageBean getContactsInfo(final int pageSize, final int pageNo, final String empcode, final String agencyid, final String agencycode)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuffer sql = new StringBuffer();
				StringBuffer count = new StringBuffer();
				StringBuffer condition = new StringBuffer();
				sql
						.append("select CONTACTS.cont_code cont_code,CONTACTS.cont_name cont_name,cont_level,CONTACTS.cont_gender,CONTACTS.cont_company,CONTACTS.cont_postion,CONTACTS.cont_phone cont_phone,CONTACTS.cont_email cont_email,CONTACTS.cont_address,CONTACTS.cont_others,CONTACTS.py_code,CONTACTS.status, AGENCY.agency_code as agency_code_ref,AGENCY.agency_name as agency_name_ref,AGEEMP.emp_code as emp_code_ref FROM dbo.c_contacts CONTACTS left join dbo.c_agency_contact AGECON on AGECON.contact_code=CONTACTS.cont_code left join dbo.c_agency AGENCY on AGENCY.agency_code=AGECON.agency_code left join dbo.c_agency_employee AGEEMP on AGEEMP.agency_code=AGENCY.agency_code where CONTACTS.status = '1' ");
				
				if (null != empcode && !"".equals(empcode))
					condition.append("and AGEEMP.emp_code='" + empcode + "' ");
				if (null != agencyid && !"".equals(agencyid))
					condition.append("and AGENCY.agency_code='" + agencyid + "' ");
				sql.append(condition);
				sql.append("order by AGENCY.agency_code");
				List<Object[]> list = session.createSQLQuery(sql.toString()).setFirstResult(pageNo).setMaxResults(pageSize).list();
				count
						.append("select count(CONTACTS.cont_code) FROM dbo.c_contacts CONTACTS left join dbo.c_agency_contact AGECON on AGECON.contact_code=CONTACTS.cont_code left join dbo.c_agency AGENCY on AGENCY.agency_code=AGECON.agency_code left join dbo.c_agency_employee AGEEMP on AGEEMP.agency_code=AGENCY.agency_code where CONTACTS.status = '1' ");
				count.append(condition);
				int totalProperty = (Long.valueOf(session.createSQLQuery(count.toString()).uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
			
		});
	}
	
	// 增加联系人信息
	public boolean saveContacts(CContacts cc, CAgencyContact ac)
	{
		boolean flag = false;
		log.info("正在保存CContacts对象...................");
		try
		{
			this.getHibernateTemplate().save(cc);
			this.getHibernateTemplate().save(ac);
			log.info("保存成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("保存对象CContacts有异常抛出...................");
			flag = false;
		}
		return flag;
	}
	
	// 修改联系人信息
	public boolean updateContacts(CContacts cc)
	{
		boolean flag = false;
		log.info("正在修改对象CContacts.........");
		try
		{
			this.getHibernateTemplate().update(cc);
			log.info("修改成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			flag = false;
			log.info("修改CContacts抛出了异常...................");
		}
		return flag;
	}
	
	// 删除联系人信息
	public boolean delContacts(CContacts cc, CAgencyContact ac)
	{
		boolean flag = false;
		log.info("正在删除CContacts....................");
		try
		{
			cc.setStatus("0");
			this.getHibernateTemplate().update(cc);
			// this.getHibernateTemplate().delete(cc);
			this.getHibernateTemplate().delete(ac);
			log.info("删除成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("删除CContacts抛出了异常...................");
			flag = false;
		}
		return flag;
	}
	
	// 获得合同列表(分页)
	@SuppressWarnings("unchecked")
	public PageBean getContractInfo(final int pageSize, final int pageNo)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				List<Object[]> list = session.getNamedQuery("getContract").setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery("SELECT COUNT(contract_code) FROM c_contract").uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	// 增加合同信息
	public boolean saveContract(CContract cc)
	{
		boolean flag = false;
		log.info("正在保存CContract对象...................");
		try
		{
			this.getHibernateTemplate().save(cc);
			log.info("保存成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("保存对象CContract有异常抛出...................");
			flag = false;
		}
		return flag;
	}
	
	// 修改合同信息
	public boolean updateContract(CContract cc)
	{
		boolean flag = false;
		log.info("正在修改对象CContract.........");
		try
		{
			this.getHibernateTemplate().update(cc);
			log.info("修改成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			flag = false;
			log.info("修改CContract抛出了异常...................");
		}
		return flag;
	}
	
	// 删除合同信息
	public boolean delContract(String cid)
	{
		boolean flag = false;
		log.info("正在删除CContract....................");
		System.out.println(cid + "=======================");
		try
		{
			CContract cc = (CContract) this.getHibernateTemplate().load(CContract.class, cid);
			// CContractAttachment
			// ca=(CContractAttachment)this.getHibernateTemplate().load(CContractAttachment.class,
			// cc.getContact_code1());
			// this.getHibernateTemplate().delete(ca);
			this.getHibernateTemplate().delete(cc);
			StringBuilder sb = new StringBuilder();
			sb.append("delete from c_contract_attachment where contract_code = " + cid);
			SQLQuery query = getSession().createSQLQuery(sb.toString());
			query.executeUpdate();
			log.info("删除成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("删除CContract抛出了异常...................");
			flag = false;
		}
		return flag;
	}
	
	// 获取合同附件列表
	@SuppressWarnings("unchecked")
	public List<CContractAttachment> getContractAttachmentListByCode(final String code)
	{
		return (List<CContractAttachment>) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public List<CContractAttachment> doInHibernate(Session session) throws HibernateException, SQLException
			{
				List<CContractAttachment> list = session.getNamedQuery("getContractAttachmentNoContentByCode").setString("contractcode", code).list();
				return list;
			}
		});
	}
	
	// 添加合同附件
	public boolean saveContractAttachment(final CContractAttachment cca)
	{
		boolean flag = false;
		log.info("正在保存CAgreement对象...................");
		try
		{
			this.getHibernateTemplate().save(cca);
			log.info("保存成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("保存对象CAgreement有异常抛出...................");
			flag = false;
		}
		return flag;
	}
	
	// 删除合同附件
	public boolean delContractAttachment(CContractAttachment cca)
	{
		boolean flag = false;
		log.info("正在删除CContractAttachment....................");
		try
		{
			this.getHibernateTemplate().delete(cca);
			log.info("删除成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("删除CContractAttachment抛出了异常...................");
			flag = false;
		}
		return flag;
	}
	
	// 获取合同附件
	public CContractAttachment getContractAttachmentByIds(String code, String id)
	{
		return (CContractAttachment) this.getHibernateTemplate().find("from dictinfo.CContractAttachment where contract_code= '" + code + "' and item_id = " + id).get(0);
	}
	
	// 获得代理协议列表(分页)
	@SuppressWarnings("unchecked")
	public PageBean getAgreementInfo(final int pageSize, final int pageNo)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				List<Object[]> list = session.getNamedQuery("getAgreementNoImg").setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery("SELECT COUNT(agree_code) FROM c_agreement").uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	// 增加代理协议信息
	public boolean saveAgreement(CAgreement ca)
	{
		boolean flag = false;
		log.info("正在保存CAgreement对象...................");
		try
		{
			this.getHibernateTemplate().save(ca);
			log.info("保存成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("保存对象CAgreement有异常抛出...................");
			flag = false;
		}
		return flag;
	}
	
	// 修改代理协议信息
	public boolean updateAgreement(CAgreement ca)
	{
		boolean flag = false;
		log.info("正在修改对象CAgreement.........");
		try
		{
			this.getHibernateTemplate().update(ca);
			log.info("修改成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			flag = false;
			log.info("修改CAgreement抛出了异常...................");
		}
		return flag;
	}
	
	// 删除代理协议信息
	public boolean delAgreement(String aid)
	{
		boolean flag = false;
		log.info("正在删除CAgreement....................");
		try
		{
			CAgreement ca = (CAgreement) this.getHibernateTemplate().load(CAgreement.class, aid);
			this.getHibernateTemplate().delete(ca);
			log.info("删除成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("删除CAgreement抛出了异常...................");
			flag = false;
		}
		return flag;
	}
	
	// 下载字典数据库图片
	public CAgreement downloadAgreementImg(String agreecode)
	{
		return this.getHibernateTemplate().get(CAgreement.class, agreecode);
	}
	
	public CContract downloadContractImg(String contractCode)
	{
		return this.getHibernateTemplate().get(CContract.class, contractCode);
	}
	
	/**
	 * 联系人、合同、代理协议字典DaoImp End
	 */
	
	/**
	 * 事件类型字典 DaoImp
	 * 
	 * @author aaron
	 * @date : 2015-5-18 下午11:18:08
	 */
	
	// 获得事件类型列表(分页)
	@SuppressWarnings("unchecked")
	public PageBean getEventTypeInfo(final int pageSize, final int pageNo)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				List<Object[]> list = session.createSQLQuery("SELECT * FROM c_event_type").setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery("SELECT COUNT(*) FROM c_event_type").uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	// 增加事件类型信息
	public boolean saveEventType(CEventType ce)
	{
		boolean flag = false;
		log.info("正在保存CEventType对象...................");
		try
		{
			this.getHibernateTemplate().save(ce);
			log.info("保存成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("保存对象CEventType有异常抛出...................");
			flag = false;
		}
		return flag;
	}
	
	// 修改事件类型信息
	public boolean updateEventType(CEventType ce)
	{
		boolean flag = false;
		log.info("正在修改对象CEventType.........");
		try
		{
			this.getHibernateTemplate().update(ce);
			log.info("修改成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			flag = false;
			log.info("修改CEventType抛出了异常...................");
		}
		return flag;
	}
	
	// 删除事件类型信息
	public boolean delEventType(CEventType ce)
	{
		boolean flag = false;
		log.info("正在CEventType....................");
		try
		{
			// CEventType cee = (CEventType)
			// this.getHibernateTemplate().load(CEventType.class, eid);
			this.getHibernateTemplate().delete(ce);
			log.info("删除成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("删除CEventType抛出了异常...................");
			flag = false;
		}
		return flag;
	}
	
	/**
	 * 事件类型字典 DaoImp END
	 */
	
	/**
	 * 医疗机构列表 DaoImp
	 */
	
	// 获得机构列表列表(分页)
	@SuppressWarnings("unchecked")
	public PageBean getAgencyInfo(final int pageSize, final int pageNo, final String empcode, final boolean all, final Map<String, String> map)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sql = new StringBuilder();
				StringBuilder countsql = new StringBuilder();
				
				countsql.append("select count(*) from dbo.c_agency a");
				
				if (all)
				{
					sql.append("select a.agency_code,a.agency_name,a.agency_alias,a.agency_address,a.bill_name,a.bill_type,express_address,phone,a.relationship,a.agency_province,a.agency_city,a.agency_info,a.agency_zip_code,a.agency_url,a.official_accounts,a.agency_type,a.py_code,a.status,a.bank,a.account,a.fax,NULL as emp_code_ref,p.name as agency_province_ref,c.name as agency_city_ref,memo from dbo.c_agency a");
					sql.append(" left join dbo.c_province p on a.agency_province = p.code left join dbo.c_city c on a.agency_city = c.code");
				} else
				{
					sql.append("select a.agency_code,a.agency_name,a.agency_alias,a.agency_address,a.bill_name,a.bill_type,express_address,phone,a.relationship,a.agency_province,a.agency_city,a.agency_info,a.agency_zip_code,a.agency_url,a.official_accounts,a.agency_type,a.py_code,a.status,a.bank,a.account,a.fax,NULL as emp_code_ref,p.name as agency_province_ref,c.name as agency_city_ref,memo from dbo.c_agency a");
					sql.append(" left join dbo.c_province p on a.agency_province = p.code left join dbo.c_city c on a.agency_city = c.code");
					sql.append(" left join dbo.c_agency_employee e on a.agency_code=e.agency_code");
					countsql.append(" left join dbo.c_agency_employee e on a.agency_code=e.agency_code");
				}
				
				sql.append(" where a.status = '1'");
				countsql.append(" where a.status = '1'");
				
				if (!all)
				{
					sql.append(" and e.emp_code='" + empcode + "'");
					countsql.append(" and e.emp_code='" + empcode + "'");
				}
				
				StringBuilder conditions = new StringBuilder();
				if (null != map.get("agency_code") && !"".equals(map.get("agency_code")))
				{
					conditions.append(" AND a.agency_code = " + map.get("agency_code"));
				}
				if (StringUtils.isNotEmpty(map.get("agency_name")))
				{
					conditions.append(" and a.agency_name like '%" + map.get("agency_name") + "%' ");
				}
				if (null != map.get("agency_province") && !"".equals(map.get("agency_province")))
				{
					conditions.append(" and a.agency_province = " + map.get("agency_province"));
				}
				if (null != map.get("agency_city") && !"".equals(map.get("agency_city")))
				{
					conditions.append(" and a.agency_city = " + map.get("agency_city"));
				}
				if (null != map.get("py_code") && !"".equals(map.get("py_code")))
				{
					conditions.append(" and a.py_code like upper('%" + map.get("py_code") + "%')");
				}
				
				sql.append(conditions);
				countsql.append(conditions);
				
				sql.append(" order by a.agency_province");
				
				List<Object[]> list = session.createSQLQuery(sql.toString()).setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery(countsql.toString()).uniqueResult().toString())).intValue();// 获得总条数
				
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	// 判断是否可见全部医院信息
	@SuppressWarnings("unchecked")
	public boolean checkAuthority(final String empcode)
	{
		return (Boolean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public Object doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = "SELECT COUNT(*) FROM dbo.c_agency_employee WHERE emp_code = '" + empcode + "' AND agency_code = 'all'";
				int totalProperty = (Long.valueOf(session.createSQLQuery(sql).uniqueResult().toString())).intValue();// 获得总条数
				if (totalProperty > 0)
					return true;
				else
					return false;
			}
		});
	}
	
	// 检查机构名称已存在
	@SuppressWarnings("unchecked")
	public boolean checkAgencyName(final String agencyname)
	{
		return (Boolean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public Object doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = "SELECT COUNT(*) FROM dbo.c_agency WHERE agency_name = '" + agencyname + "'";
				int totalProperty = (Long.valueOf(session.createSQLQuery(sql).uniqueResult().toString())).intValue();// 获得总条数
				if (totalProperty > 0)
					return true;
				else
					return false;
			}
		});
	}
	
	// 增加机构列表信息
	public boolean saveAgency(CAgency ch)
	{
		boolean flag = false;
		log.info("正在保存CAgency对象...................");
		try
		{
			this.getHibernateTemplate().save(ch);
			log.info("保存CAgency成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("保存对象CAgency有异常抛出...................");
			flag = false;
		}
		return flag;
	}
	
	// 修改医院所属员工连接表信息
	public boolean modifyAgencyRef(CAgencyEmployee cae, int tag)
	{
		boolean flag = false;
		
		try
		{
			if (tag == 1)
			{
				this.getHibernateTemplate().save(cae);
				log.info("添加CAgency对象...................");
			} else if (tag == 0)
			{
				this.getHibernateTemplate().delete(cae);
				log.info("删除CAgency对象...................");
			}
			
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("修改对象CAgency有异常抛出...................");
			flag = false;
		}
		return flag;
	}
	
	// 修改机构列表信息
	public boolean updateAgency(CAgency ch)
	{
		boolean flag = false;
		log.info("正在修改对象CAgency.........");
		try
		{
			this.getHibernateTemplate().update(ch);
			log.info("修改成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			flag = false;
			log.info("修改CAgency抛出了异常...................");
		}
		return flag;
	}
	
	// 删除机构列表信息
	public boolean delAgency(CAgency ch)
	{
		boolean flag = false;
		log.info("正在CAgency....................");
		try
		{
			// CEventType cee = (CEventType)
			// this.getHibernateTemplate().load(CEventType.class, eid);
			// this.getHibernateTemplate().delete(ch);
			
			this.getHibernateTemplate().update(ch);
			log.info("删除成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("删除CAgency抛出了异常...................");
			flag = false;
		}
		return flag;
	}
	
	// 获得机构联系列表
	@SuppressWarnings("unchecked")
	public List<CAgencyContact> getCAgencyContactList()
	{
		return this.getHibernateTemplate().find("from CAgencyContact");
	}
	
	// 获得机构联系列表(分页)
	@SuppressWarnings("unchecked")
	public PageBean getCAgencyContactInfo(final int pageSize, final int pageNo)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				sb.append("select cac.agency_code,ca.agency_name,cac.contact_code,cc.cont_name,cac.status,cac.memo");
				sb.append("from c_agency_contact cac left join c_agency ca");
				sb.append("on cac.agency_code = ca.agency_code left join c_contacts cc on cac.agency_code = cc.cont_code");
				List<Object[]> list = session.createSQLQuery(sb.toString()).setFirstResult(pageNo).setMaxResults(pageSize).list();
//				int totalProperty = (Long.valueOf(session.createSQLQuery("SELECT COUNT(*) FROM dbo.c_agency_contact").uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(100, list);
			}
		});
	}
	
	// 获得机构联系列表(分页)
	@SuppressWarnings("unchecked")
	public PageBean getAgencyContactById(final int pageSize, final int pageNo, final String agencycode)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				
				StringBuilder sb = new StringBuilder();
				sb.append("select cc.*,agency_code,contact_code,cac.status status,cac.memo memo ");
				sb.append("FROM dbo.c_agency_contact cac LEFT JOIN dbo.c_contacts cc on cac.contact_code = cc.cont_code ");
				sb.append("WHERE agency_code=" + agencycode + " ");
				List<Object[]> list = session.createSQLQuery(sb.toString()).setFirstResult(pageNo).setMaxResults(pageSize).list();
//				int totalProperty = (Long.valueOf(session.createSQLQuery("SELECT COUNT(*) FROM dbo.c_agency_contact WHERE  agency_code=" + agencycode + "").uniqueResult()
//						.toString())).intValue();
				return new PageBean(100, list);
			}
		});
	}
	
	// 增加机构联系信息
	public boolean saveCAgencyContact(CAgencyContact cag)
	{
		boolean flag = false;
		log.info("正在保存CAgencyContact对象...................");
		try
		{
			this.getHibernateTemplate().save(cag);
			log.info("保存成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("保存对象CAgencyContact有异常抛出...................");
			flag = false;
		}
		return flag;
	}
	
	// 修改机构联系人updateCAgencyContact
	public boolean updateCAgencyContact(CAgencyContact cag)
	{
		boolean flag = false;
		log.info("正在修改对象CAgencyContact.........");
		try
		{
			this.getHibernateTemplate().update(cag);
			log.info("修改成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			flag = false;
			log.info("修改CAgencyContact抛出了异常...................");
		}
		return flag;
	}
	
	// 删除机构联系人
	public boolean delCAgencyContact(CAgencyContact cag)
	{
		boolean flag = false;
		log.info("正在删除CAgencyContact....................");
		try
		{
			this.getHibernateTemplate().delete(cag);
			log.info("删除成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("删除CAgencyContact抛出了异常...................");
			flag = false;
		}
		return flag;
	}
	
	// 获取机构简介信息
	public CAgency getAgencyInfo(String agencycode)
	{
		return this.getHibernateTemplate().get(CAgency.class, agencycode);
	}
	
	// 更新机构简介信息
	@SuppressWarnings("unchecked")
	public void updateAgencyInfo(final CAgency ca)
	{
		getHibernateTemplate().execute(new HibernateCallback()
		{
			@Override
			public Object doInHibernate(Session session) throws HibernateException, SQLException
			{
				session.createSQLQuery("update c_agency set agency_info = '" + ca.getAgency_info() + "' where agency_code = " + ca.getAgency_code()).executeUpdate();
				return null;
			}
		});
	}
	
	// 获取机构资质列表
	@SuppressWarnings("unchecked")
	public PageBean getCAgencyQulificationListByCode(final int pageSize, final int pageNo, final String agency_code)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				sb.append("select agency_code,qulification_id,qulification_title,'',create_time ");
				sb.append("FROM dbo.c_agency_qulification ");
				sb.append("WHERE agency_code=" + agency_code + " ");
				List<Object[]> list = session.createSQLQuery(sb.toString()).setFirstResult(pageNo).setMaxResults(pageSize).list();
//				int totalProperty = (Long.valueOf(session.createSQLQuery("SELECT COUNT(*) FROM dbo.c_agency_qulification WHERE  agency_code=" + agency_code + "").uniqueResult()
//						.toString())).intValue();
				return new PageBean(100, list);
			}
		});
	}
	
	// 添加机构资质
	public boolean saveAgencyQulification(final CAgencyQulification ccaq)
	{
		boolean flag = false;
		log.info("正在保存CAgencyQulification对象...................");
		try
		{
			this.getHibernateTemplate().save(ccaq);
			log.info("保存成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("保存对象CAgencyQulification有异常抛出...................");
			flag = false;
		}
		return flag;
	}
	
	// 删除机构资质
	public boolean delAgencyQulification(CAgencyQulification ccaq)
	{
		boolean flag = false;
		log.info("正在删除CAgencyQulification....................");
		try
		{
			this.getHibernateTemplate().delete(ccaq);
			log.info("删除成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("删除CAgencyQulification抛出了异常...................");
			flag = false;
		}
		return flag;
	}
	
	// 加载机构资质图片
	public CAgencyQulification getAgencyQulificationByIds(String code, String id)
	{
		return (CAgencyQulification) this.getHibernateTemplate().find("from dictinfo.CAgencyQulification where agency_code= " + code + " and qulification_id = " + id).get(0);
	}
	@SuppressWarnings("unchecked")
	public PageBean getCAgencyAddressList(final int pageSize, final int pageNo, final String agency_code)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				sb.append("select * FROM dbo.c_agency_address WHERE agency_code=" + agency_code + " ");
				List<Object[]> list = session.createSQLQuery(sb.toString()).setFirstResult(pageNo).setMaxResults(pageSize).list();
//				int totalProperty = (Long.valueOf(session.createSQLQuery("SELECT COUNT(*) FROM dbo.c_agency_address WHERE  agency_code=" + agency_code + "").uniqueResult()
//						.toString())).intValue();
				return new PageBean(100, list);
			}
		});
	}
	@SuppressWarnings("unchecked")
	public List<Object[]> getCAgencyAddressListByCode(final String agency_code)
	{
		return (List<Object[]>) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public List<Object[]> doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				sb.append("select * FROM dbo.c_agency_address WHERE agency_code=" + agency_code + " ");
				return session.createSQLQuery(sb.toString()).list();
			}
		});
	}
	public CAgencyAddress getCAgencyAddress(final String agency_code,final Integer serialId){
		
		
		return this.getHibernateTemplate().execute(new HibernateCallback<CAgencyAddress>()
				{
					public CAgencyAddress doInHibernate(Session session) throws HibernateException, SQLException
					{
						String sb = "from dictinfo.CAgencyAddress where agency_code= " + agency_code + " and serial_id = " + serialId;
						return (CAgencyAddress) session.createQuery(sb).uniqueResult();
					}
					
				});
	}
	public void saveAgencyAddress(CAgencyAddress address)
	{
		this.getHibernateTemplate().save(address);
	}
	public void updateAgencyAddress(CAgencyAddress address)
	{
		this.getHibernateTemplate().update(address);
	}
	public void delAgencyAddress(CAgencyAddress address)
	{
		this.getHibernateTemplate().delete(address);
	}
	/**
	 * 机构字典 机构联系人 机构资历 DaoImp END
	 */
	
	/**
	 * 经理职权字典Action
	 */
	// 获得经理信息列表(分页)
	@SuppressWarnings("unchecked")
	public PageBean getManagerAuthority(final int pageSize, final int pageNo)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				List<Object[]> list = session
						.createSQLQuery(
								"SELECT distinct  a.manager_code,b.name as manager_name,b.position as position FROM dbo.c_authority a  LEFT JOIN dbo.xt_employee b ON a.manager_code = b.code")
						.setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery("SELECT COUNT(DISTINCT manager_code) FROM dbo.c_authority").uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	// 增加经理信息
	public boolean saveManagerAuthority(CAuthority cau)
	{
		boolean flag = false;
		log.info("正在保存CAuthority对象...................");
		try
		{
			this.getHibernateTemplate().save(cau);
			log.info("保存成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("保存对象CAuthority有异常抛出...................");
			flag = false;
		}
		return flag;
	}
	
	// 删除经理信息
	public boolean delManagerAuthority(CAuthority cau)
	{
		boolean flag = false;
		log.info("正在删除CAuthority....................");
		try
		{
			this.getHibernateTemplate().delete(cau);
			log.info("删除成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("删除CAuthority抛出了异常...................");
			flag = false;
		}
		return flag;
	}
	
	// 获得经理信息列表(分页)
	@SuppressWarnings("unchecked")
	public PageBean getManagerAuthorityEmp(final int pageSize, final int pageNo, final String manager_code)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				List<Object[]> list = session.createSQLQuery(
						"SELECT  a.manager_code,a.emp_code,b.name as emp_name,b.position as position FROM dbo.c_authority a  LEFT JOIN dbo.xt_employee b ON a.emp_code = b.code where a.manager_code = "
								+ manager_code + " ").setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery("SELECT COUNT(*) FROM dbo.c_authority where manager_code = " + manager_code + " ").uniqueResult()
						.toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	// 增加经理信息
	public boolean saveManagerAuthorityEmp(CAuthority cau)
	{
		boolean flag = false;
		log.info("正在保存CAuthority对象...................");
		try
		{
			this.getHibernateTemplate().save(cau);
			log.info("保存成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("保存对象CAuthority有异常抛出...................");
			flag = false;
		}
		return flag;
	}
	
	// 删除经理信息
	public boolean delManagerAuthorityEmp(CAuthority cau)
	{
		boolean flag = false;
		log.info("正在删除CAuthority....................");
		try
		{
			this.getHibernateTemplate().delete(cau);
			log.info("删除成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("删除CAuthority抛出了异常...................");
			flag = false;
		}
		return flag;
	}
	
	/**
	 * 经理职权字典ENd
	 */
	
	/**
	 * 员工——医疗机构字典Action
	 */
	// 获得员工列表(分页)
	@SuppressWarnings("unchecked")
	public PageBean getAgencyEmployee(final int pageSize, final int pageNo)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				List<Object[]> list = session.createSQLQuery(
						"SELECT distinct  a.emp_code,b.name as emp_name,b.position as position FROM dbo.c_agency_employee a  LEFT JOIN dbo.xt_employee b ON a.emp_code = b.code")
						.setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery("SELECT COUNT(distinct emp_code) FROM dbo.c_agency_employee").uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	// 增加员工列表
	public boolean saveAgencyEmployee(CAgencyEmployee cae)
	{
		boolean flag = false;
		log.info("正在保存CAgencyEmployee对象...................");
		try
		{
			this.getHibernateTemplate().save(cae);
			log.info("保存成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("保存对象CAgencyEmployee有异常抛出...................");
			flag = false;
		}
		return flag;
	}
	
	// 删除员工列表
	@SuppressWarnings("unchecked")
	public boolean delAgencyEmployee(final String empcode)
	{
		log.info("正在删除CAgencyEmployee....................");
		return (Boolean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public Object doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = "DELETE FROM c_agency_employee WHERE emp_code='" + empcode + "'";
				int result = session.createSQLQuery(sql).executeUpdate();
				if (result > 0)
					return true;
				else
					return false;
			}
		});
	}
	
	// 获得员工——医疗机构列表(分页)
	@SuppressWarnings("unchecked")
	public PageBean getAgencyEmployeeDetail(final int pageSize, final int pageNo, final Map<String, String> map)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				StringBuilder sbt = new StringBuilder();
				if (null != map.get("emp_code") && !"".equals(map.get("emp_code")))
				{
					sb
							.append("SELECT  a.emp_code,a.agency_code,b.agency_name FROM dbo.c_agency_employee a  LEFT JOIN dbo.c_agency b ON a.agency_code = b.agency_code where a.emp_code = '"
									+ map.get("emp_code") + "' and (b.status = '1' OR a.agency_code = 'all') ");
					sbt.append("SELECT COUNT(*) FROM dbo.c_agency_employee a LEFT JOIN dbo.c_agency b ON a.agency_code = b.agency_code where a.emp_code = '" + map.get("emp_code")
							+ "' and (b.status = '1' OR a.agency_code = 'all') ");
				}
				if (null != map.get("agency_code") && !"".equals(map.get("agency_code")))
				{
					sb.append(" AND b.agency_code = " + map.get("agency_code"));
					sbt.append(" AND b.agency_code = " + map.get("agency_code"));
				}
				if (null != map.get("agency_province") && !"".equals(map.get("agency_province")))
				{
					sb.append(" AND b.agency_province = " + map.get("agency_province"));
					sbt.append(" AND b.agency_province = " + map.get("agency_province"));
				}
				if (null != map.get("agency_city") && !"".equals(map.get("agency_city")))
				{
					sb.append(" AND b.agency_city = " + map.get("agency_city"));
					sbt.append(" AND b.agency_city = " + map.get("agency_city"));
				}
				if (null != map.get("py_code") && !"".equals(map.get("py_code")))
				{
					sb.append(" AND b.py_code like upper('%" + map.get("py_code") + "%')");
					sbt.append(" AND b.py_code like upper('%" + map.get("py_code") + "%')");
				}
				List<Object[]> list = session.createSQLQuery(sb.toString()).setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery(sbt.toString()).uniqueResult().toString())).intValue();// 获得总条数;
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	// 增加员工——医疗机构列表
	public boolean saveAgencyEmployeeDetail(CAgencyEmployee cae)
	{
		boolean flag = false;
		log.info("正在保存CAgencyEmployee对象...................");
		try
		{
			this.getHibernateTemplate().save(cae);
			log.info("保存成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("保存对象CAgencyEmployee有异常抛出...................");
			flag = false;
		}
		return flag;
	}
	
	// 删除员工——医疗机构列表
	public boolean delAgencyEmployeeDetail(CAgencyEmployee cae)
	{
		boolean flag = false;
		log.info("正在删除CAgencyEmployee....................");
		try
		{
			this.getHibernateTemplate().delete(cae);
			log.info("删除成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("删除CAgencyEmployee抛出了异常...................");
			flag = false;
		}
		return flag;
	}
	
	// 按照省份批量增加员工医院
	public boolean batchAddAgency(final String empCode, final String provinceCode)
	{
		return this.getHibernateTemplate().execute(new HibernateCallback<Boolean>()
		{
			public Boolean doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = "INSERT INTO dbo.c_agency_employee SELECT '" + empCode + "',agency_code FROM dbo.c_agency WHERE agency_province IN " + provinceCode + " ";
				int row = session.createSQLQuery(sql).executeUpdate();
				if (row > 0)
				{
					return true;
				} else
				{
					return false;
				}
			}
		});
	}
	
	/**
	 * 经理职权字典ENd
	 */
	// 获取药盒字典信息
	@SuppressWarnings("unchecked")
	public PageBean getCassetteInfo(final int pageSize, final int pageNo, final String catalog)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				sb.append("SELECT catalog,code,name,py_code,dict_desc,deleted_flag FROM yh_dict_code");
				if (catalog != null && !catalog.equals(""))
				{
					sb.append(" where catalog ='" + catalog + "'");
					sb.append(" and deleted_flag='0'");
				} else
				{
					sb.append(" where catalog =");
					sb.append(" (select top 1 catalog from dbo.yh_dict_code where deleted_flag='0')");
					sb.append(" and deleted_flag= '0'");
				}
				List<Object[]> list = session.createSQLQuery(sb.toString()).setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery("SELECT COUNT(*) FROM yh_dict_code").uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	// 获取药盒字典分类名
	@SuppressWarnings("unchecked")
	public PageBean getCasCatalogDao(final int pageSize, final int pageNo)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				List<Object[]> list = session.createSQLQuery("SELECT distinct (catalog),catalog cata FROM yh_dict_code where deleted_flag = '0'").setFirstResult(pageNo)
						.setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery("SELECT COUNT(distinct(catalog)) FROM yh_dict_code").uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	// 添加药盒操作字典 项
	public boolean saveAddDictCas(YhDictCode yhDictCode)
	{
		boolean flag = false;
		log.info("正在保存YhDictCode对象...................");
		try
		{
			this.getHibernateTemplate().save(yhDictCode);
			log.info("保存成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("保存对象YhDictCode有异常抛出...................");
			flag = false;
		}
		return flag;
	}
	
	// 修改药盒操作字典 项
	public boolean updateAddDictCas(YhDictCode yhDictCode)
	{
		boolean flag = false;
		log.info("正在修改YhDictCode....................");
		try
		{
			this.getHibernateTemplate().update(yhDictCode);
			log.info("修改成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			flag = false;
			log.info("修改YhDictCode抛出了异常...................");
		}
		return flag;
		
	}
	
	// 删除药盒操作字典 项
	public boolean delDictCas(YhDictCode yhDictCode)
	{
		boolean flag = false;
		
		log.info("正在删除YhDictCode....................");
		try
		{
			this.getHibernateTemplate().update(yhDictCode);
			log.info("删除成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			flag = false;
			log.info("删除改YhDictCode抛出了异常...................");
		}
		return flag;
		
	}
	
	// 根据catalog获取编号列表
	@SuppressWarnings("unchecked")
	public PageBean getDictCasListDao(final int pageSize, final int pageNo, final Map<String, String> map)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				sb.append("SELECT distinct(code),code FROM yh_dict_code");
				sb.append(" where catalog ='" + map.get("catalog") + "'");
				sb.append(" and code ='" + map.get("code") + "'");
				sb.append(" and deleted_flag='0'");
				List<Object[]> list = session.createSQLQuery(sb.toString()).list();
				return new PageBean(100, list);
			}
		});
	}
	
	// 判断数据库中是否有重复值
	@SuppressWarnings("unchecked")
	public List<YhDictCode> isExist(final YhDictCode yhDictCode)
	{
		return (List<YhDictCode>) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public List<YhDictCode> doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				sb.append("select catalog,code,name,py_code,dict_desc,deleted_flag from yh_dict_code where catalog = '" + yhDictCode.getCatalog() + "'");
				sb.append(" and code = '" + yhDictCode.getCode() + "'");
				List<Object[]> objs = session.createSQLQuery(sb.toString()).list();
				List<YhDictCode> list = new ArrayList<YhDictCode>();
				if (!objs.isEmpty())
				{
					
					for (int i = 0; i < objs.size(); i++)
					{
						YhDictCode yh = new YhDictCode();
						yh.setCatalog((String) objs.get(i)[0]);
						yh.setCode((String) objs.get(i)[1]);
						yh.setName((String) objs.get(i)[2]);
						yh.setPy_code((String) objs.get(i)[3]);
						yh.setDict_desc((String) objs.get(i)[4]);
						yh.setDeleted_flag("0");
						list.add(yh);
					}
					return list;
				} else
				{
					System.out.println("list.isEmpty()" + list.isEmpty());
					return list;
				}
			}
		});
	}
	
	/**
	 * 预留列表DaoImp
	 * 
	 * @author Bridge 2015-5-22 16:47:12
	 */
	
	/**
	 * 预留列表DaoImp END
	 * 
	 */
}
