package dao;

import java.sql.SQLException;
import java.util.List;
import java.util.Map;

import org.apache.commons.logging.Log;
import org.apache.commons.logging.LogFactory;
import org.hibernate.HibernateException;
import org.hibernate.Query;
import org.hibernate.Session;
import org.springframework.orm.hibernate3.HibernateCallback;
import org.springframework.orm.hibernate3.support.HibernateDaoSupport;
import medicine.YhDruginfo;
import medicine.YhHospAtfCasInfo;
import medicine.YhManufacture;
import medicine.YhPartType;
import medicine.YhPartinfo;
import util.PageBean;

/***
 * @author aaron
 * @date : 2015-12-1 上午09:44:54
 */
public class MedicineDaoImp extends HibernateDaoSupport implements MedicineDao {

	private static final Log log = LogFactory.getLog(ZdDaoImp.class);

	@SuppressWarnings("unchecked")
	@Override
	public PageBean getYhPartInfo(final int pageSize, final int pageNo) {
		return (PageBean) this.getHibernateTemplate().execute(
				new HibernateCallback() {
					public PageBean doInHibernate(Session session)
							throws HibernateException, SQLException {
						StringBuilder sb = new StringBuilder();
						sb
								.append("SELECT part_code,part_name,CAST(part_type as nvarchar)part_type,part_spec,remark FROM dbo.yh_partinfo ");

						// SQLQuery query = (SQLQuery)
						// session.createSQLQuery(sb.toString());

						List<Object[]> list = session.createSQLQuery(
								sb.toString()).setFirstResult(pageNo)
								.setMaxResults(pageSize).list();

						int totalProperty = (Long.valueOf(session
								.createSQLQuery(
										"select COUNT(*) from dbo.yh_partinfo")
								.uniqueResult().toString())).intValue();// 获得总条数
						return new PageBean(totalProperty, list);
					}
				});
	}

	@Override
	public boolean delYhPartInfo(YhPartinfo yhp) {
		boolean flag = false;
		log.info("正在删除YhPartinfo....................");
		try {
			this.getHibernateTemplate().delete(yhp);
			log.info("删除成功!");
			flag = true;
		} catch (Exception e) {
			e.printStackTrace();
			log.info("删除YhPartinfo抛出了异常...................");
			flag = false;
		}
		return flag;
	}

	@Override
	public boolean saveYhPartInfo(YhPartinfo yhp) {
		boolean flag = false;
		log.info("正在保存YhPartinfo....................");
		try {
			this.getHibernateTemplate().save(yhp);
			log.info("保存成功!");
			flag = true;
		} catch (Exception e) {
			e.printStackTrace();
			log.info("保存YhPartinfo抛出了异常...................");
			flag = false;
		}
		return flag;
	}

	@Override
	public boolean updateYhPartInfo(YhPartinfo yhp) {
		boolean flag = false;
		log.info("正在修改YhPartinfo....................");
		try {
			this.getHibernateTemplate().update(yhp);
			log.info("修改成功!");
			flag = true;
		} catch (Exception e) {
			e.printStackTrace();
			log.info("修改YhPartinfo抛出了异常...................");
			flag = false;
		}
		return flag;
	}

	@SuppressWarnings("unchecked")
	@Override
	public PageBean getYhDrugInfo(final int pageSize, final int pageNo,
			final Map<String, Object> map) {
		return (PageBean) this.getHibernateTemplate().execute(
				new HibernateCallback() {
					public PageBean doInHibernate(Session session)
							throws HibernateException, SQLException {
						StringBuilder consb = new StringBuilder();
						// if((ypName!=null && !ypName.equals(""))
						// ||(ypSpec!=null &&ypSpec.equals(""))
						// ||(ypManufacture!=null&&ypManufacture.equals(""))){
						// consb.append("select COUNT(*) from dbo.yh_druginfo where ");
						// } else {
						consb
								.append("select COUNT(*) from dbo.yh_druginfo a  left join dbo.yh_manufacture c on a.manufacture = c.code  where 1=1 and a.open_flag = '1'  ");
						// }

						StringBuilder sb = new StringBuilder();
						sb
								.append("SELECT a.source_hosp,a.drug_code,a.drug_name,a.drug_ename,a.pharm_code,a.drug_goodsname,a.drug_spec ");
						sb
								.append(",a.manufacture,c.name as manufacture_name,a.drug_type,a.shape_pattern,a.drug_length,a.drug_depth,a.drug_width,a.cup,a.vane,a.slidingholder ");
						sb
								.append(",a.tip,a.partition_plate,a.ppheight,a.rpm,a.wet_flag,a.olddb_vane,a.tag_color,a.soft_capsule,a.gue_flag,a.remark1,a.reg_date,a.py_code,a.open_flag ");
						sb.append("FROM dbo.yh_druginfo a ");
						sb
								.append(" left join dbo.yh_manufacture c on a.manufacture = c.code where 1=1 and a.open_flag = '1' ");

						if (map.get("drug_code") != null
								&& !map.get("drug_code").equals("")) {
							sb.append(" and a.drug_code = '"
									+ map.get("drug_code") + "'");
							consb.append(" and a.drug_code = '"
									+ map.get("drug_code") + "'");
						}
						if (map.get("drug_goodsname") != null
								&& !map.get("drug_goodsname").equals("")) {
							sb.append(" and UPPER(a.drug_goodsname) like '%"
									+ map.get("drug_goodsname").toString().toUpperCase() + "%'");
							consb.append(" and UPPER(a.drug_goodsname) like '%"
									+ map.get("drug_goodsname").toString().toUpperCase() + "%'");
						}
						if (map.get("yp_name") != null
								&& !map.get("yp_name").equals("")) {
							sb.append(" and UPPER(a.drug_name) like '%"
									+ map.get("yp_name").toString().toUpperCase() + "%'");
							consb.append(" and UPPER(a.drug_name) like '%"
									+ map.get("yp_name").toString().toUpperCase() + "%'");
						}
						if (map.get("yp_manufacture") != null
								&& !map.get("yp_manufacture").equals("")) {
							sb.append(" and c.name like '%"
									+ map.get("yp_manufacture") + "%'");
							consb.append(" and c.name like '%"
									+ map.get("yp_manufacture") + "%'");
						}
						if (map.get("vane") != null
								&& !map.get("vane").equals("")) {
							sb.append(" and a.vane like '%" + map.get("vane")
									+ "%'");
							consb.append(" and a.vane like '%"
									+ map.get("vane") + "%'");
						}
						sb.append(" order by CAST(drug_code as int)");

						List<Object[]> list = session.createSQLQuery(
								sb.toString()).setFirstResult(pageNo)
								.setMaxResults(pageSize).list();

						int totalProperty = (Long.valueOf(session
								.createSQLQuery(consb.toString())
								.uniqueResult().toString())).intValue();// 获得总条数
						return new PageBean(totalProperty, list);
					}
				});
	}

	@Override
	public boolean saveYhDrugInfo(YhDruginfo yhd, String yhDrugLogEmpname) {
		boolean flag = false;
		log.info("正在保存YhDruginfo....................");
		try {

			this.getHibernateTemplate().save(yhd);
			log.info("保存成功!");
			flag = true;
		} catch (Exception e) {
			e.printStackTrace();
			log.info("保存YhDruginfo抛出了异常...................");
			flag = false;
		}
		// yhLog(yhd.getDrug_code(), yhDrugLogEmpname,"0");
		return flag;
	}

	@Override
	public boolean updateYhDrugInfo(YhDruginfo yhd, String yhDrugLogEmpname) {
		boolean flag = false;
		yhLog(yhd.getDrug_code(), yhDrugLogEmpname, "1");
		log.info("正在修改YhDruginfo....................");
		try {

			this.getHibernateTemplate().update(yhd);
			log.info("修改成功!");
			flag = true;
		} catch (Exception e) {
			e.printStackTrace();
			log.info("修改YhDruginfo抛出了异常...................");
			flag = false;
		}
		return flag;
	}

	@Override
	public boolean delYhDrugInfo(YhDruginfo yhd, String yhDrugLogEmpname) {
		boolean flag = false;
		log.info("正在删除YhDruginfo....................");
		try {
			yhLog(yhd.getDrug_code(), yhDrugLogEmpname, "2");
			this.getHibernateTemplate().delete(yhd);
			log.info("删除成功!");
			flag = true;
		} catch (Exception e) {
			e.printStackTrace();
			log.info("删除YhDruginfo抛出了异常...................");
			flag = false;
		}
		return flag;
	}

	@SuppressWarnings("unchecked")
	@Override
	public PageBean getYhPartType(final int pageSize, final int pageNo,
			final Map<String, String> map) {
		return (PageBean) this.getHibernateTemplate().execute(
				new HibernateCallback() {
					public PageBean doInHibernate(Session session)
							throws HibernateException, SQLException {
						StringBuilder consb = new StringBuilder();
						consb
								.append("select COUNT(*) from dbo.yh_part_type where 1=1 ");

						StringBuilder sb = new StringBuilder();
						sb
								.append(" select CAST(part_type as nvarchar)part_type,part_subtype,py_code,part_desc from dbo.yh_part_type where 1=1 ");
						if (map.get("part_type") != null
								&& !map.get("part_type").equals("")) {
							sb.append(" and part_type = upper('"
									+ map.get("part_type") + "') ");
							consb.append(" and part_type = upper('"
									+ map.get("part_type") + "') ");
						}
						if (map.get("part_dm") != null
								&& !map.get("part_dm").equals("")) {
							sb.append(" and part_subtype like upper('%"
									+ map.get("part_dm") + "%') ");
							consb.append(" and part_subtype like upper('%"
									+ map.get("part_dm") + "%') ");
						}
						// SQLQuery query = (SQLQuery)
						// session.createSQLQuery(sb.toString());

						List<Object[]> list = session.createSQLQuery(
								sb.toString()).setFirstResult(pageNo)
								.setMaxResults(pageSize).list();

						int totalProperty = (Long.valueOf(session
								.createSQLQuery(consb.toString())
								.uniqueResult().toString())).intValue();// 获得总条数
						return new PageBean(totalProperty, list);
					}
				});
	}

	@Override
	public boolean saveYhPartType(YhPartType yhpt) {
		boolean flag = false;
		log.info("正在保存YhPartType....................");
		try {
			this.getHibernateTemplate().save(yhpt);
			log.info("保存成功!");
			flag = true;
		} catch (Exception e) {
			e.printStackTrace();
			log.info("保存YhPartType抛出了异常...................");
			flag = false;
		}
		return flag;
	}

	@Override
	public boolean updateYhPartType(YhPartType yhpt) {
		boolean flag = false;
		log.info("正在修改YhPartType....................");
		try {
			this.getHibernateTemplate().update(yhpt);
			log.info("修改成功!");
			flag = true;
		} catch (Exception e) {
			e.printStackTrace();
			log.info("修改YhPartType抛出了异常...................");
			flag = false;
		}
		return flag;
	}

	@Override
	public boolean delYhPartType(YhPartType yhpt) {
		boolean flag = false;
		log.info("正在删除YhPartType....................");
		try {
			this.getHibernateTemplate().delete(yhpt);
			log.info("删除成功!");
			flag = true;
		} catch (Exception e) {
			e.printStackTrace();
			log.info("删除YhPartType抛出了异常...................");
			flag = false;
		}
		return flag;
	}

	@SuppressWarnings("unchecked")
	@Override
	public PageBean getYhManufacture(final int pageSize, final int pageNo,
			final Map<String, String> map) {
		return (PageBean) this.getHibernateTemplate().execute(
				new HibernateCallback() {
					public PageBean doInHibernate(Session session)
							throws HibernateException, SQLException {
						StringBuilder consb = new StringBuilder();
						consb
								.append("  select COUNT(*) from dbo.yh_manufacture ");
						StringBuilder sb = new StringBuilder();
						sb
								.append("   select DISTINCT code,name,py_code from dbo.yh_manufacture ");
						// SQLQuery query = (SQLQuery)
						// session.createSQLQuery(sb.toString());
						if (map.get("manufacture_name") != null
								&& !map.get("manufacture_name").equals("")) {
							sb.append(" where name like '%"
									+ map.get("manufacture_name")
									+ "%' or py_code like '%"
									+ map.get("manufacture_name")
									+ "%' collate Chinese_PRC_CI_AI ");
							consb.append(" where name like '%"
									+ map.get("manufacture_name")
									+ "%' or py_code like '%"
									+ map.get("manufacture_name") + "%'");
						}
						List<Object[]> list = session.createSQLQuery(
								sb.toString()).setFirstResult(pageNo)
								.setMaxResults(pageSize).list();

						int totalProperty = (Long.valueOf(session
								.createSQLQuery(consb.toString())
								.uniqueResult().toString())).intValue();// 获得总条数
						return new PageBean(totalProperty, list);
					}
				});
	}

	@Override
	public boolean saveYhManufacture(YhManufacture yhmf) {
		boolean flag = false;
		log.info("正在保存YhManufacture....................");
		try {
			this.getHibernateTemplate().save(yhmf);
			log.info("保存成功!");
			flag = true;
		} catch (Exception e) {
			e.printStackTrace();
			log.info("保存YhManufacture抛出了异常...................");
			flag = false;
		}
		return flag;
	}

	@Override
	public boolean updateYhManufacture(YhManufacture yhmf) {
		boolean flag = false;
		log.info("正在修改YhManufacture....................");
		try {
			this.getHibernateTemplate().update(yhmf);
			log.info("修改成功!");
			flag = true;
		} catch (Exception e) {
			e.printStackTrace();
			log.info("修改YhManufacture抛出了异常...................");
			flag = false;
		}
		return flag;
	}

	@Override
	public boolean delYhManufacture(YhManufacture yhmf) {
		boolean flag = false;
		log.info("正在删除YhManufacture....................");
		try {
			this.getHibernateTemplate().delete(yhmf);
			log.info("删除成功！");
			flag = true;
		} catch (Exception e) {
			e.printStackTrace();
			log.info("删除YhManufacture抛出了异常...................");
			flag = false;
		}
		return flag;
	}

	@SuppressWarnings("unchecked")
	@Override
	public PageBean getYhHospAtfCasInfo(final int pageSize, final int pageNo,
			final Map<String, String> map) {
		return (PageBean) this.getHibernateTemplate().execute(
				new HibernateCallback() {
					public PageBean doInHibernate(Session session)
							throws HibernateException, SQLException {
						StringBuilder consb = new StringBuilder();
						consb
								.append("  select COUNT(*) from dbo.yh_hosp_atf_cas_info ");

						StringBuilder sb = new StringBuilder();
						sb
								.append("SELECT a.hosp_code,b.agency_name as hosp_name,a.cas_code,c.cassette_name as cas_name,a.machine_type,a.machine_qty, ");
						sb
								.append("a.machine_desc,a.machine_cas_qty ,a.send_cas_qty,a.return_cas_qty,a.real_cas_qty, ");
						sb
								.append("a.pay_cas_qty,a.his_real_cas_qty,a.his_pay_cas_qty,a.prop_type ,a.agency_code,a.first_ship_date,a.last_ship_date ");
						sb
								.append("FROM dbo.yh_hosp_atf_cas_info a left join dbo.c_agency b on a.hosp_code = b.agency_code ");
						sb
								.append("LEFT JOIN yh_cassette_info c on a.cas_code = c.cassette_code ");
						if (map.get("code") != null
								&& !map.get("code").equals("")) {
							sb.append(" where a.hosp_code = '"
									+ map.get("code") + "' ");
							consb.append(" where hosp_code = '"
									+ map.get("code") + "' ");
						}

						List<Object[]> list = session.createSQLQuery(
								sb.toString()).setFirstResult(pageNo)
								.setMaxResults(pageSize).list();

						int totalProperty = (Long.valueOf(session
								.createSQLQuery(consb.toString())
								.uniqueResult().toString())).intValue();// 获得总条数
						return new PageBean(totalProperty, list);
					}
				});
	}

	@Override
	public boolean saveYhHospAtfCasInfo(YhHospAtfCasInfo yhaf) {
		boolean flag = false;
		log.info("正在保存YhHospAtfCasInfo....................");
		try {
			this.getHibernateTemplate().save(yhaf);
			log.info("保存成功");
			flag = true;
		} catch (Exception e) {
			e.printStackTrace();
			log.info("保存YhHospAtfCasInfo抛出了异常...................");
			flag = false;
		}
		return flag;
	}

	@Override
	public boolean updateYhHospAtfCasInfo(YhHospAtfCasInfo yhaf) {
		boolean flag = false;
		log.info("正在修改YhHospAtfCasInfo....................");
		try {
			this.getHibernateTemplate().update(yhaf);
			log.info("修改成功！");
			flag = true;
		} catch (Exception e) {
			e.printStackTrace();
			log.info("修改YhHospAtfCasInfo抛出了异常...................");
			flag = false;
		}
		return flag;
	}

	@Override
	public boolean delYhHospAtfCasInfo(YhHospAtfCasInfo yhaf) {
		boolean flag = false;
		log.info("正在删除YhHospAtfCasInfo....................");
		try {
			this.getHibernateTemplate().delete(yhaf);
			log.info("删除成功！");
			flag = true;
		} catch (Exception e) {
			e.printStackTrace();
			log.info("删除YhHospAtfCasInfo抛出了异常...................");
			flag = false;
		}
		return flag;
	}

	@SuppressWarnings("unchecked")
	@Override
	public PageBean queryYhHospital(final int pageSize, final int pageNo,
			final Map<String, String> map) {
		return (PageBean) this.getHibernateTemplate().execute(
				new HibernateCallback() {
					public PageBean doInHibernate(Session session)
							throws HibernateException, SQLException {
						StringBuilder consb = new StringBuilder();
						consb
								.append("select COUNT(DISTINCT a.hosp_code)  from yh_hosp_atf_cas_info a");
						StringBuilder sb = new StringBuilder();
						sb
								.append(" select DISTINCT a.hosp_code as code ,b.agency_name as name from dbo.yh_hosp_atf_cas_info a left join c_agency b on a.hosp_code =b.agency_code ");

						if (map.get("agency_code") != null
								&& !map.get("agency_code").equals("")) {
							sb.append(" where a.hosp_code = '"
									+ map.get("agency_code") + "' ");
							consb.append(" where a.hosp_code = '"
									+ map.get("agency_code") + "' ");
						}
						// SQLQuery query = (SQLQuery)
						// session.createSQLQuery(sb.toString());

						List<Object[]> list = session.createSQLQuery(
								sb.toString()).setFirstResult(pageNo)
								.setMaxResults(pageSize).list();

						int totalProperty = (Long.valueOf(session
								.createSQLQuery(consb.toString())
								.uniqueResult().toString())).intValue();// 获得总条数
						return new PageBean(totalProperty, list);
					}
				});
	}

	@SuppressWarnings("unchecked")
	public Object yhLog(final String drugCode, final String logEmpname,
			final String logType) {
		return this.getHibernateTemplate().execute(new HibernateCallback() {
			public Object doInHibernate(Session session)
					throws HibernateException, SQLException {

				return session.createSQLQuery(
						"exec dbo.yh_DrugInfoLog '" + drugCode + "','"
								+ logEmpname + "','" + logType + "';")
						.executeUpdate();
			}
		});
	}

	@SuppressWarnings("unchecked")
	@Override
	public PageBean getYhDrugInfoLog(final int pageSize, final int pageNo) {
		return (PageBean) this.getHibernateTemplate().execute(
				new HibernateCallback() {
					public PageBean doInHibernate(Session session)
							throws HibernateException, SQLException {
						StringBuilder consb = new StringBuilder();
						consb
								.append("select COUNT(*) from dbo.yh_druginfo_log ");
						StringBuilder sb = new StringBuilder();
						sb
								.append(" SELECT drug_code,cast(log_time as datetime) as log_time,source_hosp,drug_name,drug_ename,drug_goodsname");
						sb
								.append(",drug_spec,manufacture,drug_type,shape_pattern,drug_length");
						sb
								.append(",drug_depth,drug_width,cup,vane,slidingholder,tip,partition_plate");
						sb
								.append(",ppheight,rpm,wet_flag,olddb_vane,tag_color,soft_capsule");
						sb
								.append(",gue_flag,remark1,remark2,reg_date,py_code,log_emp,update_type ");
						sb
								.append("FROM dbo.yh_druginfo_log order by log_time desc");

						// SQLQuery query = (SQLQuery)
						// session.createSQLQuery(sb.toString());

						List<Object[]> list = session.createSQLQuery(
								sb.toString()).setFirstResult(pageNo)
								.setMaxResults(pageSize).list();

						int totalProperty = (Long.valueOf(session
								.createSQLQuery(consb.toString())
								.uniqueResult().toString())).intValue();// 获得总条数
						return new PageBean(totalProperty, list);
					}
				});
	}

	// Bridge begin
	// 药品信息导出Excel
	@SuppressWarnings("unchecked")
	public List<Object[]> getOutputExcelDrugInfo(
			final Map<String, String> conditions) {
		return (List<Object[]>) this.getHibernateTemplate().execute(
				new HibernateCallback() {
					public List<Object[]> doInHibernate(Session session)
							throws HibernateException, SQLException {
						String sql = "SELECT a.reg_date,a.source_hosp,a.drug_code,a.drug_goodsname,a.drug_name,a.drug_spec ,c.name as manufacture_name,a.cup,a.vane,a.slidingholder ,a.tip,a.partition_plate,a.ppheight,a.rpm,a.drug_type,a.shape_pattern,a.drug_length,a.drug_depth,a.drug_width,a.remark1 FROM dbo.yh_druginfo a left join dbo.yh_manufacture c on a.manufacture = c.code where 1=1 ";
						String condition = "";
						if (null != conditions.get("drug_code")
								&& !"".equals(conditions.get("drug_code")))
							condition += " AND a.drug_code = '"
									+ conditions.get("drug_code") + "'";
						Query query = session.createSQLQuery(sql);
						return query.list();
					}
				});
	}

	// 药品信息作废
	public boolean cancelYhDrugInfo(final Map<String, String> conditions) {

		return this.getHibernateTemplate().execute(
				new HibernateCallback<Boolean>() {
					public Boolean doInHibernate(Session session)
							throws HibernateException, SQLException {
						if (null == conditions.get("drug_code")
								&& "".equals(conditions.get("drug_code"))){
							return false;
						}else{
							yhLog(conditions.get("drug_code"), conditions.get("emp_name"), "3");//3、作废
							String sql = "update dbo.yh_druginfo set open_flag = 2 where drug_code =  '"+conditions.get("drug_code")+"'";
							int rows = session.createSQLQuery(sql).executeUpdate();
							if (rows > 0) {
								return true;
							} else {
								return false;
							}
						}
					}
				});
	}
	
	//所有药盒信息
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getYhDrugInfoAll(final int pageSize, final int pageNo,
			final Map<String, Object> map) {
		return (PageBean) this.getHibernateTemplate().execute(
				new HibernateCallback() {
					public PageBean doInHibernate(Session session)
							throws HibernateException, SQLException {
						StringBuilder consb = new StringBuilder();
						consb
								.append("SELECT COUNT(a.drug_code) FROM dbo.yh_druginfo a  left join dbo.yh_manufacture c on a.manufacture = c.code where 1=1 ");

						StringBuilder sb = new StringBuilder();
						sb
								.append("SELECT a.source_hosp,a.drug_code,a.drug_name,a.drug_ename,a.pharm_code,a.drug_goodsname,a.drug_spec ");
						sb
								.append(",a.manufacture,c.name as manufacture_name,a.drug_type,a.shape_pattern,a.drug_length,a.drug_depth,a.drug_width,a.cup,a.vane,a.slidingholder ");
						sb
								.append(",a.tip,a.partition_plate,a.ppheight,a.rpm,a.wet_flag,a.olddb_vane,a.tag_color,a.soft_capsule,a.gue_flag,a.remark1,a.reg_date,a.py_code,a.open_flag,a.gue_flag ");
						sb.append("FROM dbo.yh_druginfo a ");
						sb
								.append(" left join dbo.yh_manufacture c on a.manufacture = c.code where 1=1 ");

						if (map.get("drug_code") != null
								&& !map.get("drug_code").equals("")) {
							sb.append(" and a.drug_code = '"
									+ map.get("drug_code") + "'");
							consb.append(" and a.drug_code = '"
									+ map.get("drug_code") + "'");
						}
						if (map.get("drug_goodsname") != null
								&& !map.get("drug_goodsname").equals("")) {
							sb.append(" and a.drug_goodsname like '%"
									+ map.get("drug_goodsname") + "%'");
							consb.append(" and a.drug_goodsname like '%"
									+ map.get("drug_goodsname") + "%'");
						}
						if (map.get("yp_name") != null
								&& !map.get("yp_name").equals("")) {
							sb.append(" and UPPER(a.drug_name) like '%"
									+ map.get("yp_name").toString().toUpperCase() + "%'");
							consb.append(" and UPPER(a.drug_name) like '%"
									+ map.get("yp_name").toString().toUpperCase() + "%'");
						}
						if (map.get("yp_manufacture") != null
								&& !map.get("yp_manufacture").equals("")) {
							sb.append(" and c.name like '%"
									+ map.get("yp_manufacture") + "%'");
							consb.append(" and c.name like '%"
									+ map.get("yp_manufacture") + "%'");
						}
						if (map.get("vane") != null
								&& !map.get("vane").equals("")) {
							sb.append(" and a.vane like '%" + map.get("vane")
									+ "%'");
							consb.append(" and a.vane like '%"
									+ map.get("vane") + "%'");
						}
						sb.append(" order by CAST(drug_code as int)");

						List<Object[]> list = session.createSQLQuery(
								sb.toString()).setFirstResult(pageNo)
								.setMaxResults(pageSize).list();

						int totalProperty = (Long.valueOf(session
								.createSQLQuery(consb.toString())
								.uniqueResult().toString())).intValue();// 获得总条数
						return new PageBean(totalProperty, list);
					}
				});
	}
	
	// Bridge end
}
