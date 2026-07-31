package dao;

import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import medicine.YhDruginfo;

import org.apache.commons.logging.Log;
import org.apache.commons.logging.LogFactory;
import org.hibernate.HibernateException;
import org.hibernate.Query;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.springframework.orm.hibernate3.HibernateCallback;
import org.springframework.orm.hibernate3.support.HibernateDaoSupport;

import util.PageBean;
import cassette.CassetteOrderDetail;
import cassette.CassetteOrderInfo;
import cassette.YhCassetteAssembleDetail;
import cassette.YhCassetteAssembleInfo;
import cassette.YhCassetteInvoice;
import cassette.YhCassetteShipDetail;
import cassette.YhCassetteShipInfo;
import cassette.YhCassetteVoucherDetail;
import cassette.YhCassetteVoucherInfo;
import cassette.YhPartVoucherDetail;
import cassette.YhPartVoucherInfo;

public class CassetteDaoImp extends HibernateDaoSupport implements CassetteDao
{
	private static final Log	log	= LogFactory.getLog(MarketDaoImp.class);
	
	/**
	 * Tab 1.订单处理 2.药盒装配
	 */
	// 药盒订单查询
	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getCasOrderInfoList(final int pageSize, final int pageNo, final Map<String, String> map)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				StringBuilder sb1 = new StringBuilder();
				sb
						.append("SELECT a.req_id,a.order_no,a.prj_code,d.prj_name as prj_name,a.hosp_code,b.agency_name as hosp_name,a.machine_type,f.machine_qty,a.order_type,a.order_date, "
								+ "a.order_emp,c.name as order_emp_name,a.remark,a.drug_sample,a.drug_sample_date,a.whether_oem,a.plan_ship_date,a.form_emp,e.name as from_name,a.form_date, "
								+ "a.confirm_date,a.confirm_emp,a.confirm_flag,a.order_status,a.cas_code,(select COUNT(1) from yh_cassette_order_detail where req_id=a.req_id) as qty,a.real_ship_date,a.whether_pay,isnull(a.store_type,'1') as store_type FROM dbo.yh_cassette_order_info a left join dbo.c_agency b on a.hosp_code=b.agency_code left join dbo.xt_employee c on a.order_emp = c.code  "
								+ "left join c_project_info d on a.prj_code = d.prj_code "
								+ "left join dbo.xt_employee e on a.form_emp = e.code "
								+ "left join dbo.yh_hosp_atf_cas_info f on f.hosp_code = b.agency_code and f.cas_code = a.cas_code " + " where 1=1 ");
				sb1.append("select COUNT(*) from dbo.yh_cassette_order_info a where 1=1 ");
				if (null != map.get("hosp_code") && !"".equals(map.get("hosp_code")))
				{
					sb.append(" and a.hosp_code='" + map.get("hosp_code") + "' ");
					sb1.append(" and a.hosp_code='" + map.get("hosp_code") + "' ");
				}
				if (null != map.get("order_bdate") && !"".equals(map.get("order_bdate")))
				{
					sb.append(" and a.order_date >='" + map.get("order_bdate").substring(0, 10) + " 00:00:00' ");
					sb1.append(" and a.order_date >='" + map.get("order_bdate").substring(0, 10) + " 00:00:00' ");
				}
				if (null != map.get("order_edate") && !"".equals(map.get("order_edate")))
				{
					sb.append(" and a.order_date <='" + map.get("order_edate").substring(0, 10) + " 23:59:59' ");
					sb1.append(" and a.order_date <='" + map.get("order_edate").substring(0, 10) + " 23:59:59' ");
				}
				if (null != map.get("order_status") && !"".equals(map.get("order_status")))
				{
					if ( map.get("order_status").equals("6")){
						sb.append(" and a.order_status != 4 ");
						sb1.append(" and a.order_status != 4 ");
					}else{
						sb.append(" and a.order_status ='" + map.get("order_status") + "' ");
						sb1.append(" and a.order_status ='" + map.get("order_status") + "' ");
					}
				}
				if (null != map.get("confirm_flag") && !"".equals(map.get("confirm_flag")))
				{
					sb.append(" and a.confirm_flag = '" + map.get("confirm_flag") + "' ");
					sb1.append(" and a.confirm_flag = '" + map.get("confirm_flag") + "' ");
				}
				if (null != map.get("cas_code") && !"".equals(map.get("cas_code")))
				{
					sb.append(" and a.cas_code = '" + map.get("cas_code") + "' ");
					sb1.append(" and a.cas_code = '" + map.get("cas_code") + "' ");
				}
				if (null != map.get("ship_status") && !"".equals(map.get("ship_status")))
				{
					sb.append(" and a.order_status != '" + map.get("ship_status") + "' and a.order_status !='5' ");
					sb1.append(" and a.order_status != '" + map.get("ship_status") + "' and a.order_status !='5' ");
				}
				if (null != map.get("whether_pay") && !"".equals(map.get("whether_pay")))
				{
					sb.append(" and whether_pay = '" + map.get("whether_pay") + "' ");
					sb1.append(" and a.whether_pay = '" + map.get("whether_pay") + "' ");
				}
				if (null != map.get("form_emp") && !"".equals(map.get("form_emp")))
				{
					sb.append(" and a.form_emp = '" + map.get("form_emp") + "' ");
					sb1.append(" and a.form_emp = '" + map.get("form_emp") + "' ");
				}
				sb.append("order by a.req_id desc");
				List<Object[]> list = session.createSQLQuery(sb.toString()).setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery(sb1.toString()).uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
		
	}
	
	// 保存药盒订单
	@Override
	public boolean saveCassetteOrderInfo(CassetteOrderInfo casordinfo)
	{
		boolean flag = false;
		log.info("正在保存CassetteOrderInfo....................");
		try
		{
			this.getHibernateTemplate().save(casordinfo);
			log.info("保存成功");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("保存CassetteOrderInfo抛出了异常...................");
			flag = false;
		}
		return flag;
	};
	
	@Override
	public boolean saveCassetteOrderDetail(CassetteOrderDetail cod)
	{
		boolean flag = false;
		log.info("正在保存CassetteOrderInfo....................");
		try
		{
			this.getHibernateTemplate().save(cod);
			log.info("保存成功");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("保存CassetteOrderInfo抛出了异常...................");
			flag = false;
		}
		return flag;
	};
	
	@Override
	public boolean updateCassetteOrderInfo(CassetteOrderInfo cassetteOrderInfo)
	{
		boolean flag = false;
		log.info("正在修改CassetteOrderInfo....................");
		try
		{
			this.getHibernateTemplate().update(cassetteOrderInfo);
			log.info("修改成功");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("修改CassetteOrderInfo抛出了异常...................");
			flag = false;
		}
		return flag;
	}
	
	// 删除药盒订单
	@Override
	public boolean delCassetteOrderInfo(CassetteOrderInfo coi)
	{
		boolean flag = false;
		log.info("正在删除CassetteOrderInfo....................");
		try
		{
			delcassetteorderdetail(coi.getReq_id());
			this.getHibernateTemplate().delete(coi);
			log.info("删除成功");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("删除CassetteOrderInfo抛出了异常...................");
			flag = false;
		}
		return flag;
	}
	
	// 根据药盒订单编号删除药盒订单
	// @SuppressWarnings("unchecked")
	// public boolean delCasOrderInfo(final CassetteOrderInfo coi) {
	// boolean flag = false;
	// log.info("正在删除YhCassetteVoucherInfo....................");
	// try {
	// delcassetteorderdetail(coi.getReq_id());
	// this.getHibernateTemplate().delete(coi);
	// log.info("删除成功");
	// flag = true;
	// } catch (Exception e) {
	// e.printStackTrace();
	// log.info("删除YhCassetteVoucherInfo抛出了异常...................");
	// flag = false;
	// }
	// return flag;
	// }
	@SuppressWarnings("unchecked")
	public Object delcassetteorderdetail(final Integer reqId)
	{
		return this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public Object doInHibernate(Session session) throws HibernateException, SQLException
			{
				
				return session.createSQLQuery("exec yh_CassetteOrderInfoDelete '" + reqId + "' ;delete yh_cassette_order_detail where req_id = " + reqId + " ").executeUpdate();
			}
		});
	}
	
	// 获取药盒订单明细
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getCassetteOrderDetail(final int pageSize, final int pageNo, final String id)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				StringBuilder sb1 = new StringBuilder();
				sb
						.append(" select a.req_id,a.item_id,case when a.drug_code IN (select drug_code from yh_cassette_order_detail where  req_id = "
								+ id
								+ " group by drug_code having COUNT(1) >1) THEN '1' ELSE '0' END AS repeat,a.req_drug_name,a.drug_name,a.drug_spec,a.manuf_name,a.case_qty,a.fee_type,c.drug_sample, "
								+ " a.drug_code,a.cas_result,a.ship_status,a.cas_code,a.vane,a.cup,a.slidingholder,a.tip,a.partition_plate,a.ppheight,a.rpm,a.cas_id,d.name as manufacture,a.req_manuf_name,a.req_drug_spec,a.drug_goodsname,a.cas_price,b.gue_flag,a.invoice_id,a.claim_id "
								+ " from yh_cassette_order_detail a left join yh_druginfo b on a.drug_code"
								+ " =b.drug_code left join yh_cassette_order_info c on a.req_id=c.req_id left join yh_manufacture d on b.manufacture = d.code where 1=1 ");
				sb1.append("select COUNT(*) from dbo.yh_cassette_order_detail a where 1=1 ");
				
				sb.append("and a.req_id = " + id + " ");
				sb1.append("and a.req_id = " + id + " ");
				
				sb.append(" ORDER BY a.item_id ");
				List<Object[]> list = session.createSQLQuery(sb.toString()).setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery(sb1.toString()).uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	@Override
	public boolean saveExcel(final CassetteOrderDetail cod)
	{
		
		return this.getHibernateTemplate().execute(new HibernateCallback<Boolean>()
		{
			public Boolean doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = "insert into yh_cassette_order_detail (req_id,item_id,req_drug_name,req_drug_spec,req_manuf_name,case_qty,cas_price) values (" + cod.getReq_id() + ","
						+ cod.getItem_id() + ",'" + cod.getReq_drug_name() + "','" + cod.getReq_drug_spec() + "','" + cod.getReq_manuf_name() + "'," + cod.getCase_qty() + ",'"
						+ cod.getCas_price() + "')";
				int rows = session.createSQLQuery(sql).executeUpdate();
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
	
	@Override
	public boolean saveAsmExcel(final YhCassetteAssembleDetail cad)
	{
		
		return this.getHibernateTemplate().execute(new HibernateCallback<Boolean>()
		{
			public Boolean doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = "insert into yh_cassette_assemble_detail " + "(asm_id,item_id,cas_code,cas_qty,cup,vane,slidingholder,tip,partition_plate,ppheight,rpm) values ("
						+ cad.getAsm_id() + "," + cad.getItem_id() + ",'" + cad.getCas_code() + "'," + cad.getCas_qty() + ",'" + cad.getCup() + "','" + cad.getVane() + "',"
						+ cad.getSlidingholder() + "," + cad.getTip() + ",'" + cad.getPartition_plate() + "'," + cad.getPpheight() + ",'" + cad.getRpm() + "')";
				int rows = session.createSQLQuery(sql).executeUpdate();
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
	
	@Override
	public boolean updateCassetteOrderDetail(CassetteOrderDetail cod)
	{
		
		boolean flag = false;
		log.info("正在修改CassetteOrderDetail....................");
		try
		{
			this.getHibernateTemplate().update(cod);
			log.info("修改成功");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("修改CassetteOrderDetail抛出了异常...................");
			flag = false;
		}
		return flag;
		
	}
	
	@SuppressWarnings("unchecked")
	public boolean updateOrderDetailInvoiceIdByIds(final int reqId, final int itemId, final int invoiceId)
	{
		getHibernateTemplate().execute(new HibernateCallback()
		{
			@Override
			public Object doInHibernate(Session session) throws HibernateException, SQLException
			{
				return session.createSQLQuery("UPDATE yh_cassette_order_detail SET invoice_id = " + invoiceId + " WHERE req_id = " + reqId + " AND item_id=" + itemId + "")
						.executeUpdate();
			}
		});
		return true;
	}
	
	@SuppressWarnings("unchecked")
	public boolean updateOrderDetailClaimIdByIds(final int reqId, final int itemId, final int claimId)
	{
		getHibernateTemplate().execute(new HibernateCallback()
		{
			@Override
			public Object doInHibernate(Session session) throws HibernateException, SQLException
			{
				return session.createSQLQuery("UPDATE yh_cassette_order_detail SET claim_id = " + claimId + " WHERE req_id = " + reqId + " AND item_id=" + itemId + "")
						.executeUpdate();
			}
		});
		return true;
	}
	
	@Override
	public boolean addCassetteOrderDetail(CassetteOrderDetail cod)
	{
		boolean flag = false;
		log.info("正在保存CassetteOrderDetail....................");
		try
		{
			this.getHibernateTemplate().save(cod);
			log.info("保存成功");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("保存CassetteOrderDetail抛出了异常...................");
			flag = false;
		}
		return flag;
	}
	
	@Override
	public boolean delCassetteOrderDetail(CassetteOrderDetail cod)
	{
		
		boolean flag = false;
		log.info("正在删除delCassetteOrderDetail....................");
		try
		{
			this.getHibernateTemplate().delete(cod);
			log.info("删除成功");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("删除delCassetteOrderDetail抛出了异常...................");
			flag = false;
		}
		return flag;
		
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean confirmCassetteOrderInfo(final int reqId, final String empId)
	{
		
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				sb.append("exec yh_CassetteOrderConfirm2 " + reqId + ",'" + empId + "';");
				
				List<Object[]> list = session.createSQLQuery(sb.toString()).list();
				
				return new PageBean(1, list);
			}
		});
		
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean checkCassetteOrderDetail(final String code, final String id)
	{
		
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				sb.append("exec yh_CheckCassetteAcct2 " + code + ",'" + id + "';");
				
				List<Object[]> list = session.createSQLQuery(sb.toString()).list();
				return new PageBean(1, list);
			}
		});
		
	}
	
	/**
	 * 检查成品库存中的蓝色药盒
	 */
	@SuppressWarnings("unchecked")
	@Override
	public PageBean cancleOrder(final int reqId, final String empId)
	{
		
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				sb.append("exec yh_CassetteOrderCancle " + reqId + ",'" + empId + "';");
				
				List<Object[]> list = session.createSQLQuery(sb.toString()).list();
				
				return new PageBean(1, list);
			}
		});
		
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean cancleDetail(final int reqId, final String id)
	{
		
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				sb.append("exec yh_CassetteOrderDetailCancle " + reqId + ",'" + id + "';");
				
				List<Object[]> list = session.createSQLQuery(sb.toString()).list();
				
				return new PageBean(1, list);
			}
		});
		
	}
	
	// 取消审核装配单
	@SuppressWarnings("unchecked")
	@Override
	public PageBean disConfirm(final int asmId, final String empId)
	{
		
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				sb.append("exec yh_CassetteAssembleCancle " + asmId + ",'" + empId + "';");
				
				List<Object[]> list = session.createSQLQuery(sb.toString()).list();
				
				return new PageBean(1, list);
			}
		});
		
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean confirmAssemble(final int reqId, final String empId)
	{
		
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				sb.append("exec yh_CassetteAssembleConfirm " + reqId + ",'" + empId + "';");
				
				List<Object[]> list = session.createSQLQuery(sb.toString()).list();
				
				return new PageBean(1, list);
			}
		});
		
	}
	
	/**
	 * 获取药盒装配单
	 */
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getCassetteAssembleInfo(final int pageSize, final int pageNo, final Map<String, String> map)
	{
		
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb1 = new StringBuilder();
				sb1.append("select COUNT(*) from dbo.yh_cassette_assemble_info where 1=1");
				
				StringBuilder sb = new StringBuilder();
				sb.append("select a.asm_id,a.asm_no,a.asm_date,a.asm_emp,a.asm_desc,a.asm_type ");
				sb.append(" ,a.hosp_code,b.agency_name as hosp_name,a.order_no,a.confirm_flag,a.confirm_emp,a.confirm_date,ycoi.whether_pay  ");
				sb
						.append(" from dbo.yh_cassette_assemble_info a left join dbo.c_agency b on a.hosp_code = b.agency_code  left join yh_cassette_order_info ycoi on a.order_no = ycoi.order_no where 1=1");
				if (map.get("hosp_code") != null && !map.get("hosp_code").equals(""))
				{
					sb.append(" and a.hosp_code ='" + map.get("hosp_code") + "' ");
					sb1.append("and hosp_code ='" + map.get("hosp_code") + "' ");
				}
				if (null != map.get("order_bdate") && !"".equals(map.get("order_bdate")))
				{
					sb.append(" and a.confirm_date >='" + map.get("order_bdate").substring(0, 10) + " 00:00:00' ");
					sb1.append(" and confirm_date >='" + map.get("order_bdate").substring(0, 10) + " 00:00:00' ");
				}
				if (null != map.get("order_edate") && !"".equals(map.get("order_edate")))
				{
					sb.append(" and a.confirm_date <='" + map.get("order_edate").substring(0, 10) + " 23:59:59' ");
					sb1.append(" and confirm_date <='" + map.get("order_edate").substring(0, 10) + " 23:59:59' ");
				}
				if (null != map.get("confirm_flag") && !"".equals(map.get("confirm_flag")))
				{
					sb.append(" and a.confirm_flag = '" + map.get("confirm_flag") + "' ");
					sb1.append(" and confirm_flag = '" + map.get("confirm_flag") + "' ");
				}
				sb.append(" order by a.asm_id desc");
				List<Object[]> list = session.createSQLQuery(sb.toString()).setFirstResult(pageNo).setMaxResults(pageSize).list();
				
				int totalProperty = (Long.valueOf(session.createSQLQuery(sb1.toString()).uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
		
	}
	
	/**
	 * 药盒装配单明细
	 */
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getCassetteAssembleDetail(final int pageSize, final int pageNo, final String id)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				StringBuilder sb1 = new StringBuilder();
				sb
						.append("select a.asm_id,a.item_id,a.drug_code,a.cas_qty,a.cup,a.vane,a.slidingholder,a.tip,a.partition_plate,a.ppheight,a.rpm,a.cas_id,a.asm_flag,"
								+ "b.drug_goodsname,b.drug_name,b.drug_spec,c.name as manufacture,a.asm_remark,b.gue_flag from dbo.yh_cassette_assemble_detail a left join dbo.yh_druginfo b on a.drug_code = b.drug_code left join dbo.yh_manufacture c on b.manufacture = c.code where 1=1 ");
				sb1.append("select COUNT(*) from dbo.yh_cassette_assemble_detail a where 1=1 ");
				if (id != null && !id.equals(""))
				{
					sb.append("and a.asm_id = " + id + " ");
					sb1.append("and a.asm_id = " + id + " ");
				}
				sb.append(" ORDER BY a.vane ");
				List<Object[]> list = session.createSQLQuery(sb.toString()).setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery(sb1.toString()).uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getCheckOrderDetail(final String id)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				// StringBuilder sb = new StringBuilder();
				
				// sb.append("select * from yh_cassette_order_detail where cas_result='2'"
				// );
				// sb.append("and req_id = "+id+" ");
				StringBuilder sb1 = new StringBuilder();
				sb1.append("select COUNT(*) from yh_cassette_order_detail where cas_result='2' and req_id=" + id + " ");
				// List<Object[]> list =
				// session.createSQLQuery(sb.toString()).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery(sb1.toString()).uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, null);
				
			}
		});
	}
	
	/**
	 * 保存装配单详情
	 */
	@Override
	public boolean saveCassetteAssembleInfo(YhCassetteAssembleInfo ycai)
	{
		boolean flag = false;
		log.info("正在保存CassetteAssembleInfo....................");
		try
		{
			this.getHibernateTemplate().save(ycai);
			log.info("保存成功");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("保存CassetteAssembleInfo抛出了异常...................");
			flag = false;
		}
		return flag;
	}
	
	@Override
	public List<Integer> getCasOrderDetail(final Integer reqId)
	{
		return this.getHibernateTemplate().execute(new HibernateCallback<List<Integer>>()
		{
			@SuppressWarnings("unchecked")
			public List<Integer> doInHibernate(Session session) throws HibernateException, SQLException
			{
				// List<Integer> list = new ArrayList<Integer>();
				// StringBuilder sb=new StringBuilder();
				String sb = "select item_id from dbo.yh_cassette_order_detail where req_id = " + reqId + " and cas_result = '1' ";
				// List<Integer> row =
				// (session.createSQLQuery(sb.toString()).uniqueResult().toString()).list();
				// return row;
				return (List<Integer>) session.createSQLQuery(sb).list();
			}
		});
		
	}
	
	@Override
	public List<Integer> getCassetteOrderDetailItemId(final Integer reqId)
	{
		return this.getHibernateTemplate().execute(new HibernateCallback<List<Integer>>()
		{
			@SuppressWarnings("unchecked")
			public List<Integer> doInHibernate(Session session) throws HibernateException, SQLException
			{
				// List<Integer> list = new ArrayList<Integer>();
				// StringBuilder sb=new StringBuilder();
				String sb = "select item_id from dbo.yh_cassette_order_detail where req_id = " + reqId + " and cas_result = '2' ";
				// List<Integer> row =
				// (session.createSQLQuery(sb.toString()).uniqueResult().toString()).list();
				// return row;
				return (List<Integer>) session.createSQLQuery(sb).list();
			}
		});
		
	}
	
	@Override
	public CassetteOrderDetail getCasOrderDetailById(final Integer reqId, final Integer itemId)
	{
		return this.getHibernateTemplate().execute(new HibernateCallback<CassetteOrderDetail>()
		{
			public CassetteOrderDetail doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sb = "From CassetteOrderDetail  where req_id = " + reqId + " and item_id = " + itemId + " ";
				return (CassetteOrderDetail) session.createQuery(sb).uniqueResult();
			}
			
		});
	}
	
	@Override
	public CassetteOrderInfo getCasOrderDetailByOrderNo(final String orderNo)
	{
		return this.getHibernateTemplate().execute(new HibernateCallback<CassetteOrderInfo>()
		{
			public CassetteOrderInfo doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sb = "From CassetteOrderInfo c where c.order_no = '" + orderNo + "'";
				return (CassetteOrderInfo) session.createQuery(sb).uniqueResult();
			}
		});
	}
	
	@Override
	public YhDruginfo getDrugInfoByCode(final String drugCode)
	{
		return this.getHibernateTemplate().execute(new HibernateCallback<YhDruginfo>()
		{
			public YhDruginfo doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sb = "From YhDruginfo c where c.drug_code = '" + drugCode + "' ";
				return (YhDruginfo) session.createQuery(sb).uniqueResult();
			}
		});
	}
	
	@Override
	public boolean saveCassetteAssembleDetail(YhCassetteAssembleDetail ycad)
	{
		boolean flag = false;
		log.info("正在保存CassetteAssembleInfo....................");
		try
		{
			this.getHibernateTemplate().save(ycad);
			log.info("保存成功");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("保存YhCassetteAssembleDetail抛出了异常...................");
			flag = false;
		}
		return flag;
	}
	
	// 删除装配单及详情
	@SuppressWarnings("unchecked")
	public Object delCasAsmDetail(final Integer asmId)
	{
		return this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public Object doInHibernate(Session session) throws HibernateException, SQLException
			{
				
				return session.createSQLQuery("delete yh_cassette_assemble_detail where asm_id = " + asmId + " ").executeUpdate();
			}
		});
	}
	
	@Override
	public boolean delCasAsmInfo(YhCassetteAssembleInfo ycai)
	{
		boolean flag = false;
		log.info("正在删除YhCassetteAssembleInfo....................");
		try
		{
			delCasAsmDetail(ycai.getAsm_id());
			this.getHibernateTemplate().delete(ycai);
			log.info("删除成功");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("删除YhCassetteAssembleInfo抛出了异常...................");
			flag = false;
		}
		return flag;
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public List<Integer> getCasAsmDetailSize(final Integer id)
	{
		return this.getHibernateTemplate().execute(new HibernateCallback<List<Integer>>()
		{
			public List<Integer> doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sb = "select item_id from dbo.yh_cassette_assemble_detail where asm_id = " + id + " ";
				return (List<Integer>) session.createSQLQuery(sb).list();
			}
		});
		
	}
	
	@Override
	public YhCassetteAssembleDetail getCasAsmByItemId(final Integer asmId, final Integer itemId)
	{
		return this.getHibernateTemplate().execute(new HibernateCallback<YhCassetteAssembleDetail>()
		{
			public YhCassetteAssembleDetail doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sb = "From YhCassetteAssembleDetail c where c.asm_id = " + asmId + " and item_id =  " + itemId + " order by c.vane";
				return (YhCassetteAssembleDetail) session.createQuery(sb).uniqueResult();
			}
		});
	}
	
	@Override
	public boolean updateAsmDetail(YhCassetteAssembleDetail ycad)
	{
		
		boolean flag = false;
		log.info("正在修改YhCassetteAssembleDetail....................");
		try
		{
			this.getHibernateTemplate().update(ycad);
			log.info("保修改成功");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("修改YhCassetteAssembleDetail抛出了异常...................");
			flag = false;
		}
		return flag;
		
	}
	
	// 医院发货汇总明细导出Excel
	@SuppressWarnings("unchecked")
	public List<Object[]> getexportExcelAssemble(final String id)
	{
		return (List<Object[]>) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public List<Object[]> doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = "select row_number() over(order by a.vane,b.drug_code) as item_id,d.agency_name,a.cas_id,a.cas_qty,b.drug_goodsname,b.drug_name, "
						+ "b.drug_spec,e.name,a.cup,a.vane,a.slidingholder,a.tip,a.partition_plate,a.ppheight,a.rpm,b.gue_flag,a.asm_remark "
						+ "from yh_cassette_assemble_detail a left join yh_druginfo b on a.drug_code = b.drug_code "
						+ "left join yh_cassette_assemble_info c on a.asm_id=c.asm_id " + "left join c_agency d on c.hosp_code=d.agency_code "
						+ "left join yh_manufacture e on b.manufacture=e.code " + "where c.asm_id = ";
				
				String orderby = " ORDER BY a.vane,b.drug_code";
				
				Query query = session.createSQLQuery(sql + id + orderby);
				
				return query.list();
			}
		});
	}
	
	@SuppressWarnings("unchecked")
	public List<Object[]> getExportCasExcelOrder(final String id)
	{
		return (List<Object[]>) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public List<Object[]> doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = "select row_number() over(order by a.vane,a.drug_code) as item_id,d.agency_name,a.cas_id,a.case_qty,b.drug_goodsname,b.drug_name, "
						+ "b.drug_spec,e.name,a.cup,a.vane,a.slidingholder,a.tip,a.partition_plate,a.ppheight,a.rpm "
						+ "from yh_cassette_order_detail a left join yh_druginfo b on a.drug_code = b.drug_code " + "left join yh_cassette_order_info c on a.req_id=c.req_id "
						+ "left join c_agency d on c.hosp_code=d.agency_code " + "left join yh_manufacture e on b.manufacture=e.code "
						+ "where a.cas_id is not NULL and c.req_id = ";
				// 要和装配单导出顺序一致！
				
				String orderby = " ORDER BY a.vane,a.drug_code";
				
				Query query = session.createSQLQuery(sql + id + orderby);
				
				return query.list();
			}
		});
	}
	
	@Override
	@SuppressWarnings("unchecked")
	public List<Object[]> getexportExcelOrder(final String id)
	{
		return (List<Object[]>) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public List<Object[]> doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = "select row_number() over(order by a.item_id) as item_id,a.req_drug_name,a.req_manuf_name,"
						+ "	a.req_drug_spec,a.drug_code,a.drug_goodsname,a.drug_name,a.drug_spec,d.name as manufacture,"
						+ "	a.case_qty,"
						+ "	CASE a.fee_type when '0' then '免费' ELSE '收费' end as fee_type,c.drug_sample,  a.cup,a.vane,a.slidingholder,a.tip,a.partition_plate,"
						+ "	a.ppheight,a.rpm,case a.cas_result when '1' then '可以制作' when '2' then '需要药样' when '3' then '下批制作' when '4' then '不能制作' when '5' then '制作完成' end as cas_result,"
						+ "	case a.ship_status when '0' then '未装配' when '1' then '已装配' when '2' then '发货完成' end as ship_status,"
						+ "	case a.cas_code when 'L' then '蓝色' when 'Z' then '棕色' end as cas_code,a.cas_id  from " + "	yh_cassette_order_detail a "
						+ "	left join yh_druginfo b on a.drug_code =b.drug_code " + "	left join yh_cassette_order_info c on a.req_id=c.req_id "
						+ "	left join yh_manufacture d on b.manufacture = d.code  where a.req_id = ";
				
				String orderby = " ORDER BY a.vane,a.drug_code";
				
				Query query = session.createSQLQuery(sql + id + orderby);
				
				return query.list();
			}
		});
	}
	
	/**
	 * Tab END
	 */
	
	/**
	 * Arron 1.零件出库 2.零件入库
	 */
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getYhPartVoucherIn(final int pageSize, final int pageNo, final Map<String, String> map)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder countsb = new StringBuilder();
				countsb.append("select COUNT(*) from dbo.yh_part_voucher_info where acct_type = '01' or acct_type = '02' ");
				
				StringBuilder sb = new StringBuilder();
				sb.append("select a.part_voucher_id,a.part_voucher_no,CAST(part_voucher_date as DATETIME )part_voucher_date, ");
				sb.append("a.opt_emp,CAST(acct_type as varchar) acct_type,b.name as acct_name,a.confirm_emp,a.confirm_date,a.confirm_flag,a.remark ");
				sb.append("from dbo.yh_part_voucher_info a left join dbo.yh_dict_code b on a.acct_type = b.code ");
				sb.append("where acct_type like '1_'  and b.catalog = 'part' ");
				if (map.get("ks_date") != null && !map.get("ks_date").equals(""))
				{
					sb.append(" and a.part_voucher_date >='" + map.get("ks_date") + "' ");
					countsb.append("and part_voucher_date >='" + map.get("ks_date") + "' ");
				}
				if (map.get("jz_date") != null && !map.get("jz_date").equals(""))
				{
					sb.append(" and a.part_voucher_date <='" + map.get("jz_date") + "' ");
					countsb.append("and part_voucher_date <='" + map.get("jz_date") + "' ");
				}
				if (map.get("confirm_type") != null && !map.get("confirm_type").equals(""))
				{
					sb.append(" and a.confirm_flag ='" + map.get("confirm_type") + "' ");
					countsb.append("and confirm_flag ='" + map.get("confirm_type") + "' ");
				}
				sb.append("order by part_voucher_id desc");
				// SQLQuery query = (SQLQuery)
				// session.createSQLQuery(sb.toString());
				
				List<Object[]> list = session.createSQLQuery(sb.toString()).setFirstResult(pageNo).setMaxResults(pageSize).list();
				
				int totalProperty = (Long.valueOf(session.createSQLQuery(countsb.toString()).uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	@Override
	public boolean saveYhPartVoucherIn(YhPartVoucherInfo yhpvi)
	{
		boolean flag = false;
		log.info("正在保存YhPartVoucherInfo....................");
		try
		{
			this.getHibernateTemplate().save(yhpvi);
			log.info("保存成功");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("保存YhPartVoucherInfo抛出了异常...................");
			flag = false;
		}
		return flag;
	}
	
	@Override
	public boolean updateYhPartVoucherIn(YhPartVoucherInfo yhpvi)
	{
		boolean flag = false;
		log.info("正在修改YhPartVoucherInfo....................");
		try
		{
			this.getHibernateTemplate().update(yhpvi);
			log.info("保修改成功");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("修改YhPartVoucherInfo抛出了异常...................");
			flag = false;
		}
		return flag;
	}
	
	@Override
	public boolean delYhPartVoucherIn(YhPartVoucherInfo yhpvi)
	{
		boolean flag = false;
		log.info("正在删除YhPartVoucherInfo....................");
		try
		{
			delYhPartVoucherDetailIn(yhpvi.getPart_voucher_id());
			this.getHibernateTemplate().delete(yhpvi);
			log.info("删除成功");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("删除YhPartVoucherInfo抛出了异常...................");
			flag = false;
		}
		return flag;
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean queryYhPartVoucherDetailIn(final int pageSize, final int pageNo, final Map<String, Integer> map)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder countsb = new StringBuilder();
				countsb.append("select COUNT(*) from dbo.yh_part_voucher_detail ");
				
				StringBuilder sb = new StringBuilder();
				sb.append("select a.part_voucher_id,a.part_code,b.part_name,a.part_spec, ");
				sb.append("a.part_qty,a.part_desc,a.item_id from dbo.yh_part_voucher_detail a ");
				sb.append("LEFT JOIN dbo.yh_partinfo b on a.part_code = b.part_code ");
				if (map.get("pv_id") != null && !map.get("pv_id").equals(""))
				{
					sb.append("where a.part_voucher_id = " + map.get("pv_id") + " ");
					countsb.append("where part_voucher_id = " + map.get("pv_id") + " ");
				}
				sb.append("ORDER BY a.item_id");
				// SQLQuery query = (SQLQuery)
				// session.createSQLQuery(sb.toString());
				
				List<Object[]> list = session.createSQLQuery(sb.toString()).setFirstResult(pageNo).setMaxResults(pageSize).list();
				
				int totalProperty = (Long.valueOf(session.createSQLQuery(countsb.toString()).uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	@SuppressWarnings("unchecked")
	public Object delYhPartVoucherDetailIn(final Integer partCode)
	{
		return this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public Object doInHibernate(Session session) throws HibernateException, SQLException
			{
				
				return session.createSQLQuery("delete dbo.yh_part_voucher_detail where part_voucher_id = " + partCode + " ").executeUpdate();
			}
		});
	}
	
	@Override
	public boolean saveYhPartVoucherDetailIn(YhPartVoucherDetail yhpvd)
	{
		boolean flag = false;
		log.info("正在保存YhPartVoucherDetail....................");
		try
		{
			this.getHibernateTemplate().save(yhpvd);
			log.info("保存成功");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("保存YhPartVoucherDetail抛出了异常...................");
			flag = false;
		}
		return flag;
	}
	
	@Override
	public boolean updateYhPartVoucherDetailIn(YhPartVoucherDetail yhpvd)
	{
		boolean flag = false;
		log.info("正在修改YhPartVoucherDetail....................");
		try
		{
			this.getHibernateTemplate().update(yhpvd);
			log.info("修改成功");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("修改YhPartVoucherDetail抛出了异常...................");
			flag = false;
		}
		return flag;
	}
	
	@Override
	public boolean delYhPartVoucherDetailIn(YhPartVoucherDetail yhpvd)
	{
		boolean flag = false;
		log.info("正在删除YhPartVoucherDetail....................");
		try
		{
			this.getHibernateTemplate().delete(yhpvd);
			log.info("删除成功");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("删除YhPartVoucherDetail抛出了异常...................");
			flag = false;
		}
		return flag;
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getYhPartVoucherOut(final int pageSize, final int pageNo, final Map<String, String> map)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder countsb = new StringBuilder();
				countsb
						.append("select COUNT(*) from dbo.yh_part_voucher_info a left join dbo.yh_dict_code b on a.acct_type = b.code left join dbo.yh_cassette_assemble_info c on a.link_id = c.asm_id and a.acct_type = '20' left join dbo.c_agency d on c.hosp_code = d.agency_code where acct_type like '2_'  and b.catalog = 'part'  ");
				
				StringBuilder sb = new StringBuilder();
				sb.append("select a.part_voucher_id,a.part_voucher_no,CAST(part_voucher_date as DATETIME )part_voucher_date, ");
				sb
						.append("a.opt_emp,CAST(acct_type as varchar) acct_type,b.name as acct_name,a.confirm_emp,a.confirm_date,a.confirm_flag,a.remark,a.link_id,c.asm_no,d.agency_name ");
				sb.append("from dbo.yh_part_voucher_info a left join dbo.yh_dict_code b on a.acct_type = b.code ");
				sb.append("left join dbo.yh_cassette_assemble_info c on a.link_id = c.asm_id and a.acct_type = '20' ");
				sb.append("left join dbo.c_agency d on c.hosp_code = d.agency_code ");
				sb.append("where acct_type like '2_'  and b.catalog = 'part' ");
				if (map.get("ks_date") != null && !map.get("ks_date").equals(""))
				{
					sb.append(" and a.part_voucher_date >='" + map.get("ks_date") + "' ");
					countsb.append("and a.part_voucher_date >='" + map.get("ks_date") + "' ");
				}
				if (map.get("jz_date") != null && !map.get("jz_date").equals(""))
				{
					sb.append(" and a.part_voucher_date <='" + map.get("jz_date") + "' ");
					countsb.append("and a.part_voucher_date <='" + map.get("jz_date") + "' ");
				}
				if (map.get("confirm_type") != null && !map.get("confirm_type").equals(""))
				{
					sb.append(" and a.confirm_flag ='" + map.get("confirm_type") + "' ");
					countsb.append("and a.confirm_flag ='" + map.get("confirm_type") + "' ");
				}
				sb.append("order by part_voucher_id desc");
				// SQLQuery query = (SQLQuery)
				// session.createSQLQuery(sb.toString());
				
				List<Object[]> list = session.createSQLQuery(sb.toString()).setFirstResult(pageNo).setMaxResults(pageSize).list();
				
				int totalProperty = (Long.valueOf(session.createSQLQuery(countsb.toString()).uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean affirmYhPartVoucherInId(final Integer partVoucherId, final String empId)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				sb.append("exec dbo.yh_PartVoucherInConfirm " + partVoucherId + ",'" + empId + "';");
				
				List<Object[]> list = session.createSQLQuery(sb.toString()).list();
				
				// int totalProperty =
				// (Long.valueOf(session.createSQLQuery(countsb.toString()).uniqueResult().toString()))
				// .intValue();// 获得总条数
				return new PageBean(1, list);
			}
		});
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean affirmYhPartVoucherOutId(final Integer partVoucherId, final String empId)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				sb.append("exec dbo.yh_PartVoucherOutConfirm " + partVoucherId + ",'" + empId + "';");
				List<Object[]> list = session.createSQLQuery(sb.toString()).list();
				
				// int totalProperty =
				// (Long.valueOf(session.createSQLQuery(countsb.toString()).uniqueResult().toString()))
				// .intValue();// 获得总条数
				return new PageBean(1, list);
			}
		});
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getYhPartAcctDetailAcctQty(final Map<String, String> map)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				StringBuilder sb2 = new StringBuilder();
				sb.append("select (isnull(sum1.入库总量,0)-isnull(sum2.出库总量,0)) as 可出库数量 from ");
				if (map.get("part_code") != null && !map.get("part_code").equals(""))
				{
					sb.append("(select SUM(acct_qty) as 入库总量 from dbo.yh_part_acct_detail where part_code = '" + map.get("part_code") + "' ");
					sb2.append("(select SUM(acct_qty) as 出库总量 from dbo.yh_part_acct_detail where part_code = '" + map.get("part_code") + "' ");
				}
				if (map.get("part_spec") != null && !map.get("part_spec").equals(""))
				{
					sb.append("and part_spec = '" + map.get("part_spec") + "' and acct_type like '1%') sum1, ");
					sb2.append("and part_spec = '" + map.get("part_spec") + "' and acct_type like '2%') sum2 ");
				}
				sb = sb.append(sb2);
				List<Object[]> list = session.createSQLQuery(sb.toString()).list();
				return new PageBean(1, list);
			}
		});
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getYhSaveRepeat(final Map<String, Object> map)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				sb.append("select COUNT(part_voucher_id) from dbo.yh_part_voucher_detail where ");
				if (map.get("part_voucher_id") != null && !map.get("part_voucher_id").equals(""))
				{
					sb.append("part_voucher_id = " + map.get("part_voucher_id") + " ");
				}
				if (map.get("part_code") != null && !map.get("part_code").equals(""))
				{
					sb.append("and part_code = '" + map.get("part_code") + "' ");
				}
				if (map.get("part_spec") != null && !map.get("part_spec").equals(""))
				{
					sb.append("and part_spec = '" + map.get("part_spec") + "' ");
				}
				List<Object[]> list = session.createSQLQuery(sb.toString()).list();
				return new PageBean(1, list);
			}
		});
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getYhPartInventoryQuery(final int pageSize, final int pageNo, final Map<String, Object> map)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				StringBuilder countsb = new StringBuilder();
				sb.append("exec yh_QueryPartStoreAcct '");
				if (map.get("part_info") != null && !map.get("part_info").equals(""))
				{
					sb.append(map.get("part_info") + " ");
				} else
				{
					sb.append("<root> ");
				}
				sb.append("<tp>" + pageSize + "</tp>");
				sb.append("<pn>" + pageNo + "</pn>");
				sb.append("</root>';");
				countsb.append("select count(*) from (select distinct part_code,part_spec from dbo.yh_part_acct_detail) a");
				List<Object[]> list = session.createSQLQuery(sb.toString()).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery(countsb.toString()).uniqueResult().toString())).intValue();// 获得总条数
				if (list.size() < totalProperty && list.size()<100){
					totalProperty = list.size();
				}
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getYhPartInventoryQueryDetail(final int pageSize, final int pageNo, final Map<String, Object> map)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				StringBuilder countsb = new StringBuilder();
				sb
						.append("select a.confirm_date,a.acct_desc,b.name,a.acct_qty,c.part_unit,d.part_voucher_no,case when b.code like '1_' then 1 WHEN b.code like '2_' THEN 2 ELSE 0 END as part_flag,a.vouch_id from  dbo.yh_part_acct_detail a left join dbo.yh_dict_code b on b.code = a.acct_type and catalog = 'part' left join dbo.yh_partinfo c on a.part_code = c.part_code left join dbo.yh_part_voucher_info d on d.part_voucher_id = a.vouch_id where 1=1 ");
				countsb
						.append("select count(1) from  dbo.yh_part_acct_detail a left join dbo.yh_dict_code b on b.code = a.acct_type and catalog = 'part' left join dbo.yh_partinfo c on a.part_code = c.part_code left join dbo.yh_part_voucher_info d on d.part_voucher_id = a.vouch_id where 1=1 ");
				if (map.get("part_code") != null && !map.get("part_code").equals(""))
				{
					sb.append(" and a.part_code = '" + map.get("part_code") + "' ");
					countsb.append(" and a.part_code = '" + map.get("part_code") + "' ");
				}
				if (map.get("part_spec") != null && !map.get("part_spec").equals(""))
				{
					sb.append(" and a.part_spec = '" + map.get("part_spec") + "' ");
					countsb.append(" and a.part_spec = '" + map.get("part_spec") + "' ");
				}
				sb.append(" order by a.confirm_date desc ");
				List list = session.createSQLQuery(sb.toString()).setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery(countsb.toString()).uniqueResult().toString())).intValue();
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean queryYhPartPurchaseInfoByID(final int pageSize, final int pageNo, Map<String, Object> map)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder countsb = new StringBuilder();
				countsb.append("  select COUNT(*) from dbo.yh_part_purchase_info where confirm_flag = '1' ");
				
				StringBuilder sb = new StringBuilder();
				sb.append("select purchase_id,purchase_no,purchase_date,purchase_emp,remark,confirm_flag,confirm_emp,confirm_date ");
				sb.append("from dbo.yh_part_purchase_info where confirm_flag = '1' order by purchase_id desc ");
				List<Object[]> list = session.createSQLQuery(sb.toString()).setFirstResult(pageNo).setMaxResults(pageSize).list();
				
				int totalProperty = (Long.valueOf(session.createSQLQuery(countsb.toString()).uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public Object inputYhPartVoucherDetailIn(final int pvId, final String id)
	{
		return this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public Object doInHibernate(Session session) throws HibernateException, SQLException
			{
				int a = Integer.parseInt(id);
				StringBuilder sb = new StringBuilder();
				sb.append("declare @voucher_detail table ( ");
				sb.append("[item_id]  int identity(1, 1),[part_voucher_id]  int,[part_code] varchar(4),[part_spec] varchar(24),");
				sb.append("[part_qty]  int,[part_desc] varchar(24)) ");
				sb.append("insert into @voucher_detail(part_voucher_id,part_code,part_spec,part_qty,part_desc) ");
				sb
						.append("select " + pvId + " as part_voucher_id,part_code,part_spec,part_qty,remark as part_desc from dbo.yh_part_purchase_detail where purchase_id = " + a
								+ " ");
				sb.append("insert dbo.yh_part_voucher_detail(part_voucher_id,part_code,part_spec,part_qty,part_desc,item_id) ");
				sb.append("select  part_voucher_id,part_code,part_spec,part_qty,part_desc,item_id from @voucher_detail ");
				return session.createSQLQuery(sb.toString()).executeUpdate();
			}
		});
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public ArrayList<Object[]> getYhPartInventoryQueryArr(final int pageSize, final int pageNo, final Map<String, Object> map)
	{
		return (ArrayList) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public ArrayList doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				StringBuilder countsb = new StringBuilder();
				sb.append("exec yh_QueryPartStoreAcct '");
				if (map.get("part_info") != null && !map.get("part_info").equals(""))
				{
					sb.append(map.get("part_info") + " ");
				} else
				{
					sb.append("<root> ");
				}
				sb.append("<tp>" + pageSize + "</tp>");
				sb.append("<pn>" + pageNo + "</pn>");
				sb.append("</root>';");
				countsb.append("select  count(*) from (select distinct part_code,part_spec from dbo.yh_part_acct_detail) a");
				List<Object[]> list = session.createSQLQuery(sb.toString()).list();
				// int totalProperty =
				// (Long.valueOf(session.createSQLQuery(countsb.toString()).uniqueResult().toString()))
				// .intValue();// 获得总条数
				return (ArrayList) list;
			}
		});
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean queryYhPartGGType(final int pageSize, final int pageNo, final Map<String, Object> map)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder countsb = new StringBuilder();
				countsb.append("select COUNT(*) from dbo.yh_part_acct_detail a left join dbo.yh_partinfo b on a.part_type = b.part_type ");
				
				StringBuilder sb = new StringBuilder();
				sb.append("select distinct(a.part_spec) as code,a.part_spec as name ");
				sb.append("from dbo.yh_part_acct_detail a left join dbo.yh_partinfo b on b.part_code = a.part_code ");
				if (map.get("part_code") != null && !map.get("part_code").equals(""))
				{
					sb.append("where b.part_code = '" + map.get("part_code") + "' ");
					countsb.append("where b.part_code = '" + map.get("part_code") + "' ");
				}
				sb.append("  order by a.part_spec ");
				List<Object[]> list = session.createSQLQuery(sb.toString()).list();
				
				int totalProperty = (Long.valueOf(session.createSQLQuery(countsb.toString()).uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public ArrayList<Object[]> getYhPartInventoryQueryDetailArr(final int pageSize, final int pageNo, final Map<String, Object> map)
	{
		return (ArrayList<Object[]>) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public List<Object[]> doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				StringBuilder countsb = new StringBuilder();
				sb.append("exec yh_QueryPartAcctDetail '");
				if (map.get("part_info") != null && !map.get("part_info").equals(""))
				{
					sb.append(map.get("part_info") + " ");
				} else
				{
					sb.append("<root> ");
				}
				sb.append("<tp>" + pageSize + "</tp>");
				sb.append("</root>';");
				countsb.append("select COUNT(*) from dbo.yh_part_acct_detail");
				if (map.get("part_code") != null && !map.get("part_code").equals(""))
				{
					countsb.append(" where part_code = '" + map.get("part_code") + "' ");
				}
				if (map.get("part_spec") != null && !map.get("part_spec").equals(""))
				{
					countsb.append(" and part_spec = '" + map.get("part_spec") + "' ");
				}
				List<Object[]> list = session.createSQLQuery(sb.toString()).setFirstResult(pageNo).list();
				return (ArrayList) list;
			}
		});
	}
	
	/**
	 * Arron END
	 */
	
	/**
	 * Bridge 1.药盒入库 2.药盒出库
	 */
	@SuppressWarnings("unchecked")
	public PageBean getCasVoucherInList(final int limit, final int start, final String acct_type, final String hosp_code, final String voucher_bdate, final String voucher_edate,
			final String store_type, final String confirm_flag)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = "select voucher_id,voucher_no,ycvi.cas_code,yci.cassette_name,acct_type,ycvi.store_type,ydc.name acct_type_name,case ycvi.store_type when '2' then ycvi.hosp_code else ycoi.hosp_code end as hosp_code,ca.agency_name,ycai.asm_id,ycai.asm_no,ycvi.order_no,voucher_date,voucher_desc,ycvi.confirm_flag,ycoi.whether_pay "
						+ "from yh_cassette_voucher_info ycvi "
						+ "left join yh_cassette_assemble_info ycai on ycvi.asm_id = ycai.asm_id "
						+ "left join yh_cassette_order_info ycoi on ycvi.order_no = ycoi.order_no "
						+ "left join c_agency ca on ycoi.hosp_code = ca.agency_code  "
						+ "left join yh_dict_code ydc on ydc.code = ycvi.acct_type  "
						+ "left join yh_cassette_info yci on ycvi.cas_code = yci.cassette_code where 1=1 and ydc.catalog = 'cas'  ";
				// if (acct_type.equals("12") && store_type.equals("1")
				// ){//jap
				// sql += " and yci.cassette_code = 'L' ";
				// }
				StringBuilder sb = new StringBuilder();
				if (acct_type != null && !acct_type.equals(""))
				{
					sb.append(" and ycvi.acct_type = '" + acct_type + "' ");
				}
				if (hosp_code != null && !hosp_code.equals("") && store_type.equals("1") )
				{
					sb.append(" and ca.agency_code = '" + hosp_code + "' ");
				}else if(hosp_code != null && !hosp_code.equals("") && store_type.equals("2") ){
					sb.append(" and ycvi.hosp_code = '" + hosp_code + "' ");
				}
				if (voucher_bdate != null && !voucher_bdate.equals(""))
				{
					sb.append(" and ycvi.voucher_date >= '" + voucher_bdate.substring(0, 10) + " 00:00:00' ");
				}
				if (voucher_edate != null && !voucher_edate.equals(""))
				{
					sb.append(" and ycvi.voucher_date <= '" + voucher_edate.substring(0, 10) + " 23:59:59' ");
				}
				if (store_type != null && !store_type.equals(""))
				{
					sb.append(" and ycvi.store_type = '" + store_type + "' ");
				}
				if (confirm_flag != null && !confirm_flag.equals(""))
				{
					sb.append(" and ycvi.confirm_flag = '" + confirm_flag + "' ");
				}
				String orderby = " order by  voucher_date desc ";
				List<Object[]> list = session.createSQLQuery((sql + sb + orderby).toString()).setFirstResult(start).setMaxResults(limit).list();
				int totalProperty = (Long
						.valueOf(session
								.createSQLQuery(
										"select count(1) from yh_cassette_voucher_info ycvi left join yh_cassette_assemble_info ycai on ycvi.asm_id = ycai.asm_id left join yh_cassette_order_info ycoi on ycvi.order_no = ycoi.order_no left join c_agency ca on ycoi.hosp_code = ca.agency_code  where 1=1 "
												+ sb + "  ").uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
	};
	
	@SuppressWarnings("unchecked")
	public PageBean getCasVoucherIDetailn(final int pageSize, final int pageNo, final Map<String, Integer> map)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder countsb = new StringBuilder();
				countsb
						.append("select COUNT(*) from yh_cassette_voucher_detail VOUCHERDETAIL left join yh_cassette_voucher_info YHCASSETTEVOUCHERINFO on YHCASSETTEVOUCHERINFO.voucher_id = VOUCHERDETAIL.voucher_id where 1=1 and YHCASSETTEVOUCHERINFO.acct_type like '1_' ");
				
				StringBuilder sb = new StringBuilder();
				String sql = "select YHCASSETTEVOUCHERINFO.voucher_id,item_id,cas_id,cas_qty,VOUCHERDETAIL.drug_name,VOUCHERDETAIL.drug_goodsname,VOUCHERDETAIL.drug_spec,MANUFACTURE.name manufacture,VOUCHERDETAIL.cup,VOUCHERDETAIL.vane,VOUCHERDETAIL.slidingholder,VOUCHERDETAIL.tip,VOUCHERDETAIL.partition_plate,VOUCHERDETAIL.ppheight,VOUCHERDETAIL.rpm,asm_remark,VOUCHERDETAIL.cas_code,cas_spec,VOUCHERDETAIL.remark,yd.gue_flag from dbo.yh_cassette_voucher_detail VOUCHERDETAIL  left join yh_cassette_voucher_info YHCASSETTEVOUCHERINFO on YHCASSETTEVOUCHERINFO.voucher_id = VOUCHERDETAIL.voucher_id  left join yh_druginfo yd on VOUCHERDETAIL.drug_name = yd.drug_name and VOUCHERDETAIL.manufacture = yd.manufacture and VOUCHERDETAIL.vane = yd.vane and VOUCHERDETAIL.ppheight = yd.ppheight and VOUCHERDETAIL.drug_spec = yd.drug_spec left join yh_manufacture MANUFACTURE on VOUCHERDETAIL.manufacture = MANUFACTURE.code where 1=1 ";
//				String sql = "select YHCASSETTEVOUCHERINFO.voucher_id,item_id,cas_id,cas_qty,drug_name,drug_goodsname,drug_spec,MANUFACTURE.name manufacture,cup,vane,slidingholder,tip,partition_plate,VOUCHERDETAIL.ppheight,rpm,asm_remark,VOUCHERDETAIL.cas_code,cas_spec,remark from dbo.yh_cassette_voucher_detail VOUCHERDETAIL left join yh_cassette_voucher_info YHCASSETTEVOUCHERINFO on YHCASSETTEVOUCHERINFO.voucher_id = VOUCHERDETAIL.voucher_id left join yh_manufacture MANUFACTURE on VOUCHERDETAIL.manufacture = MANUFACTURE.code  where 1=1 and YHCASSETTEVOUCHERINFO.acct_type like '1_' ";
				if (map.get("voucher_id") != null && !map.get("voucher_id").equals(0))
				{
					sb.append("and VOUCHERDETAIL.voucher_id = " + map.get("voucher_id") + " ");
					countsb.append("and VOUCHERDETAIL.voucher_id =" + map.get("voucher_id") + " ");
				}
				sb.append(" order by VOUCHERDETAIL.vane ");
				System.out.println(pageNo);
				System.out.println(pageSize);
				List<Object[]> list = session.createSQLQuery(sql + sb).setFirstResult(pageNo).setMaxResults(pageSize).list();
				
				int totalProperty = (Long.valueOf(session.createSQLQuery(countsb.toString()).uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	@SuppressWarnings("unchecked")
	public PageBean getCasVoucherDetailOut(final int pageSize, final int pageNo, final Map<String, Integer> map)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder countsb = new StringBuilder();
				countsb
						.append("select COUNT(*) from yh_cassette_voucher_detail VOUCHERDETAIL left join yh_cassette_voucher_info YHCASSETTEVOUCHERINFO on YHCASSETTEVOUCHERINFO.voucher_id = VOUCHERDETAIL.voucher_id  where 1=1 and YHCASSETTEVOUCHERINFO.acct_type like '2_' ");
				
				StringBuilder sb = new StringBuilder();
//				String sql = "select YHCASSETTEVOUCHERINFO.voucher_id,item_id,cas_id,cas_qty,drug_name,drug_goodsname,drug_spec,MANUFACTURE.name manufacture,cup,vane,slidingholder,tip,partition_plate,VOUCHERDETAIL.ppheight,rpm,asm_remark,VOUCHERDETAIL.cas_code,cas_spec,remark from dbo.yh_cassette_voucher_detail VOUCHERDETAIL left join yh_cassette_voucher_info YHCASSETTEVOUCHERINFO on YHCASSETTEVOUCHERINFO.voucher_id = VOUCHERDETAIL.voucher_id left join yh_manufacture MANUFACTURE on VOUCHERDETAIL.manufacture = MANUFACTURE.code  where 1=1 and YHCASSETTEVOUCHERINFO.acct_type like '2_' ";
				String sql = "select YHCASSETTEVOUCHERINFO.voucher_id,item_id,cas_id,cas_qty,VOUCHERDETAIL.drug_name,VOUCHERDETAIL.drug_goodsname,VOUCHERDETAIL.drug_spec,MANUFACTURE.name manufacture,VOUCHERDETAIL.cup,VOUCHERDETAIL.vane,VOUCHERDETAIL.slidingholder,VOUCHERDETAIL.tip,VOUCHERDETAIL.partition_plate,VOUCHERDETAIL.ppheight,VOUCHERDETAIL.rpm,asm_remark,VOUCHERDETAIL.cas_code,cas_spec,remark,yd.gue_flag  from dbo.yh_cassette_voucher_detail VOUCHERDETAIL  left join yh_cassette_voucher_info YHCASSETTEVOUCHERINFO on YHCASSETTEVOUCHERINFO.voucher_id = VOUCHERDETAIL.voucher_id  left join yh_druginfo yd on VOUCHERDETAIL.drug_name = yd.drug_name and VOUCHERDETAIL.manufacture = yd.manufacture and VOUCHERDETAIL.vane = yd.vane and VOUCHERDETAIL.ppheight = yd.ppheight and VOUCHERDETAIL.drug_spec = yd.drug_spec left join yh_manufacture MANUFACTURE on VOUCHERDETAIL.manufacture = MANUFACTURE.code where 1=1 and YHCASSETTEVOUCHERINFO.acct_type like '2_' ";
				if (map.get("voucher_id") != null && !map.get("voucher_id").equals(0))
				{
					sb.append("and VOUCHERDETAIL.voucher_id = " + map.get("voucher_id") + " ");
					countsb.append("and VOUCHERDETAIL.voucher_id =" + map.get("voucher_id") + " ");
				}
				sb.append(" order by VOUCHERDETAIL.vane ");
				// SQLQuery query = (SQLQuery)
				// session.createSQLQuery(sb.toString());
				
				List<Object[]> list = session.createSQLQuery(sql + sb).setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery(countsb.toString()).uniqueResult().toString())).intValue();
				
				// int totalProperty =
				// (Long.valueOf(session.createSQLQuery(countsb.toString()).uniqueResult().toString()))
				// .intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	@SuppressWarnings("unchecked")
	public PageBean getCasVoucherDetaiAll(final int pageSize, final int pageNo, final Map<String, String> map)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder countsb = new StringBuilder();
				countsb.append("select COUNT(*) from yh_cassette_voucher_detail ycvd where 1=1 ");
				
				StringBuilder sb = new StringBuilder();
				sb
						.append("select distinct(ycad.cas_id),cas_code,yci.cassette_color,ycad.vane,ycad.drug_code,yd.drug_name,ym.name manufacture_name,1 cas_qty,ca.agency_name,ycai.asm_desc remark "
								+ "from yh_cassette_assemble_detail ycad "
								+ "left join yh_cassette_voucher_detail ycvd on  ycad.cas_id = ycvd.cas_id "
								+ "left join yh_cassette_info yci on yci.cassette_code = ycvd.cas_code "
								+ "left join yh_druginfo yd on yd.drug_code = ycad.drug_code "
								+ "left join yh_manufacture ym on ym.code = yd.manufacture "
								+ "left join yh_cassette_assemble_info ycai on ycai.asm_id = ycad.asm_id "
								+ "left join c_agency ca on ca.agency_code = ycai.hosp_code where 1=1 ");
				if (map.get("vane") != null && !map.get("vane").equals(""))
				{
					sb.append("and ycad.vane like '%" + map.get("vane") + "%' ");
					countsb.append("and ycad.vane like '%" + map.get("vane") + "%' ");
				}
				if (map.get("drug_name") != null && !map.get("drug_name").equals(""))
				{
					sb.append("and yd.drug_name like '%" + map.get("drug_name") + "%' ");
					countsb.append("and yd.drug_name like '%" + map.get("drug_name") + "%' ");
				}
				if (map.get("drug_code") != null && !map.get("drug_code").equals(""))
				{
					sb.append("and ycad.drug_code like '%" + map.get("drug_code") + "%' ");
					countsb.append("and ycad.drug_code like '%" + map.get("drug_code") + "%' ");
				}
				List<Object[]> list = session.createSQLQuery(sb.toString()).setFirstResult(pageNo).setMaxResults(pageSize).list();
				
				int totalProperty = 100;// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	@Override
	public boolean saveYhCasVoucherIn(YhCassetteVoucherInfo ycvi)
	{
		boolean flag = false;
		log.info("正在保存YhCasVoucherInfo....................");
		try
		{
			this.getHibernateTemplate().save(ycvi);
			log.info("保存成功");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("保存YhCasVoucherInfo抛出了异常...................");
			flag = false;
		}
		return flag;
	}
	
	// 订单添加药盒
	@SuppressWarnings("unchecked")
	public PageBean saveYhCasVoucherOut(final Integer voucherId, final String orderNo, final String acctType)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				sb.append("exec dbo.yh_CassetteVoucherUpdateDetailOrderOut " + voucherId + ",'" + orderNo + "','" + acctType + "';");
				List<Object[]> list = session.createSQLQuery(sb.toString()).list();
				System.out.println(list.get(0)[0]);
				System.out.println(list.get(0)[1]);
				return new PageBean(1, list);
			}
		});
	}
	
	@Override
	public boolean updateYhCasVoucherIn(YhCassetteVoucherInfo ycvi)
	{
		boolean flag = false;
		log.info("正在修改YhCassetteVoucherInfo....................");
		try
		{
			this.getHibernateTemplate().update(ycvi);
			// addYhAssembleHospById(asmId,hospCode);
			log.info("保修改成功");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("修改YhCassetteVoucherInfo抛出了异常...................");
			flag = false;
		}
		return flag;
	}
	
	@SuppressWarnings("unchecked")
	public Object addYhAssembleHospById(final Integer asmId, final String hospCode)
	{
		return this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public Object doInHibernate(Session session) throws HibernateException, SQLException
			{
				
				return session.createSQLQuery("update yh_cassette_assemble_info set hosp_code = '" + hospCode + "' where asm_id = " + asmId + " ").executeUpdate();
			}
		});
	}
	
	@Override
	public boolean delYhCasVoucherIn(YhCassetteVoucherInfo ycvi)
	{
		boolean flag = false;
		log.info("正在删除YhCassetteVoucherInfo....................");
		try
		{
			delyhcassettevoucherdetailin(ycvi.getVoucher_id());
			this.getHibernateTemplate().delete(ycvi);
			log.info("删除成功");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("删除YhCassetteVoucherInfo抛出了异常...................");
			flag = false;
		}
		return flag;
	}
	
	// 确认药盒入库单
	@SuppressWarnings("unchecked")
	public PageBean updateYhCasVoucherDetail(final Integer voucherId, final String casId, final String acctType)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				sb.append("exec dbo.yh_CassetteVoucherUpdateDetail " + voucherId + ",'" + casId + "','" + acctType + "';");
				List<Object[]> list = session.createSQLQuery(sb.toString()).list();
				System.out.println(list.get(0)[0]);
				System.out.println(list.get(0)[1]);
				return new PageBean(1, list);
			}
		});
	}
	
	@Override
	public boolean delYhCasDetailIn(YhCassetteVoucherDetail ycvd)
	{
		boolean flag = false;
		log.info("正在删除YhPartVoucherDetail....................");
		try
		{
			this.getHibernateTemplate().delete(ycvd);
			log.info("删除成功");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("删除YhPartVoucherDetail抛出了异常...................");
			flag = false;
		}
		return flag;
	}
	
	@SuppressWarnings("unchecked")
	public Object delyhcassettevoucherdetailin(final Integer partCode)
	{
		return this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public Object doInHibernate(Session session) throws HibernateException, SQLException
			{
				
				return session.createSQLQuery("delete yh_cassette_voucher_detail where voucher_id = " + partCode + " ").executeUpdate();
			}
		});
	}
	
	// 根据出库单ID获取出库单详细列表
	@SuppressWarnings("unchecked")
	public PageBean getYhCassetteVoucherDetailListByVoucherId(final String voucherID)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = "SELECT VOUCHERDETAIL.voucher_id,VOUCHERDETAIL.item_id,VOUCHERDETAIL.cas_code,VOUCHERDETAIL.cas_id,VOUCHERDETAIL.cas_spec,VOUCHERDETAIL.cas_qty,VOUCHERDETAIL.remark,VOUCHERDETAIL.vane, ASSEMBLEDETAIL.drug_code,ASSEMBLEINFO.hosp_code AS agency_code, DRUGINFO.drug_name AS drug_code_ref, DRUGINFO.manufacture AS drug_manufacture, MANUFACTURE.name AS drug_manufacture_ref, AGENCY.agency_name AS agency_code_ref FROM dbo.yh_cassette_voucher_detail VOUCHERDETAIL LEFT JOIN dbo.yh_cassette_assemble_detail ASSEMBLEDETAIL ON ASSEMBLEDETAIL.cas_id = VOUCHERDETAIL.cas_id LEFT JOIN dbo.yh_druginfo DRUGINFO ON DRUGINFO.drug_code = ASSEMBLEDETAIL.drug_code LEFT JOIN dbo.yh_manufacture MANUFACTURE ON MANUFACTURE.code = DRUGINFO.manufacture LEFT JOIN dbo.yh_cassette_assemble_info ASSEMBLEINFO ON ASSEMBLEINFO.asm_id = ASSEMBLEDETAIL.asm_id LEFT JOIN dbo.c_agency AGENCY ON AGENCY.agency_code = ASSEMBLEINFO.hosp_code WHERE VOUCHERDETAIL.voucher_id = "
						+ voucherID;
				Query query = session.createSQLQuery(sql);
				
				List list = query.list();
				return new PageBean(0, list);
			}
		});
	}
	
	// 根据出库单ID和药盒ID获取出库单详细项
	@SuppressWarnings("unchecked")
	public List<Object[]> getYhCassetteVoucherDetailByVoucherIdAndCasId(final String voucherID, final String casID)
	{
		return (List<Object[]>) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public List<Object[]> doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = "SELECT VOUCHERDETAIL.voucher_id,VOUCHERDETAIL.item_id,VOUCHERDETAIL.cas_code,VOUCHERDETAIL.cas_id,VOUCHERDETAIL.cas_spec,VOUCHERDETAIL.cas_qty,VOUCHERDETAIL.remark,VOUCHERDETAIL.vane, ASSEMBLEDETAIL.drug_code,ASSEMBLEINFO.hosp_code AS agency_code, DRUGINFO.drug_name AS drug_code_ref, DRUGINFO.manufacture AS drug_manufacture, MANUFACTURE.name AS drug_manufacture_ref, AGENCY.agency_name AS agency_code_ref FROM dbo.yh_cassette_voucher_detail VOUCHERDETAIL LEFT JOIN dbo.yh_cassette_assemble_detail ASSEMBLEDETAIL ON ASSEMBLEDETAIL.cas_id = VOUCHERDETAIL.cas_id LEFT JOIN dbo.yh_druginfo DRUGINFO ON DRUGINFO.drug_code = ASSEMBLEDETAIL.drug_code LEFT JOIN dbo.yh_manufacture MANUFACTURE ON MANUFACTURE.code = DRUGINFO.manufacture LEFT JOIN dbo.yh_cassette_assemble_info ASSEMBLEINFO ON ASSEMBLEINFO.asm_id = ASSEMBLEDETAIL.asm_id LEFT JOIN dbo.c_agency AGENCY ON AGENCY.agency_code = ASSEMBLEINFO.hosp_code WHERE VOUCHERDETAIL.voucher_id = "
						+ voucherID + " AND VOUCHERDETAIL.cas_id = '" + casID + "'";
				Query query = session.createSQLQuery(sql);
				
				List<Object[]> list = query.list();
				return list;
			}
		});
	}
	
	// 确认药盒入库单
	@SuppressWarnings("unchecked")
	public PageBean execProcCasConfirm(final Integer voucherId, final String empId,final String storeType)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
//				sb.append("exec dbo.yh_CassetteVoucherInConfirm2 " + voucherId + ",'" + empId + "';");	 二次库更新	
				sb.append("exec dbo.yh_CassetteVoucherInConfirm2 " + voucherId + ",'" + empId + "','"+storeType+"';");
				List<Object[]> list = session.createSQLQuery(sb.toString()).list();
				System.out.println(list.get(0)[0]);
				System.out.println(list.get(0)[1]);
				return new PageBean(1, list);
			}
		});
	}
	
	@SuppressWarnings("unchecked")
	public PageBean getCasVoucherOrderNo(final int limit, final int start, final String acct_type, final String voucher_bdate, final String voucher_edate, final String confirm_flag)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = "select voucher_id,voucher_no,ycvi.cas_code,yci.cassette_name,acct_type,ydc.name acct_type_name,ycoi.hosp_code,ca.agency_name,ycvi.order_no asm_id,voucher_date,voucher_desc,ycvi.confirm_flag "
						+ "from yh_cassette_voucher_info ycvi "
						+ "left join yh_cassette_order_info ycoi on ycvi.order_no = ycoi.order_no "
						+ "left join c_agency ca on ycoi.hosp_code = ca.agency_code  "
						+ "left join yh_dict_code ydc on ydc.code = ycvi.acct_type  "
						+ "left join yh_cassette_info yci on ycvi.cas_code = yci.cassette_code where 1=1 and ydc.catalog = 'cas' ";
				StringBuilder sb = new StringBuilder();
				if (acct_type != null && !acct_type.equals(""))
				{
					sb.append(" and ycvi.acct_type = '" + acct_type + "' ");
				}
				if (voucher_bdate != null && !voucher_bdate.equals(""))
				{
					sb.append(" and voucher_date >= '" + voucher_bdate.substring(0, 10) + " 00:00:00' ");
				}
				if (voucher_edate != null && !voucher_edate.equals(""))
				{
					sb.append(" and voucher_date <= '" + voucher_edate.substring(0, 10) + " 23:59:59' ");
				}
				if (confirm_flag != null && !confirm_flag.equals(""))
				{
					sb.append(" and ycvi.confirm_flag = '" + confirm_flag + "' ");
				}
				List<Object[]> list = session.createSQLQuery((sql + sb).toString()).setFirstResult(start).setMaxResults(limit).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery("SELECT COUNT(1) FROM yh_cassette_voucher_info ycvi where 1=1 " + sb).uniqueResult().toString()))
						.intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
	};
	
	@SuppressWarnings("unchecked")
	public PageBean getCasVoucherOutList(final int limit, final int start, final String acct_type, final String hosp_code, final String voucher_bdate, final String voucher_edate,
			final String store_type, final String confirm_flag)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = "select ycvi.voucher_id,voucher_no,ycvi.cas_code,yci.cassette_name,acct_type,ydc.name acct_type_name,ycvi.store_type,ycoi.hosp_code,ca.agency_name,ycvi.order_no,voucher_date,voucher_desc,ycvi.confirm_flag,t.detail_qty,ycoi.whether_pay  "
						+ "from yh_cassette_voucher_info ycvi "
						+ "left join yh_cassette_order_info ycoi on ycvi.order_no = ycoi.order_no "
						+ "left join c_agency ca on ycoi.hosp_code = ca.agency_code  "
						+ "left join yh_dict_code ydc on ydc.code = ycvi.acct_type  "
						+ "left join yh_cassette_info yci on ycvi.cas_code = yci.cassette_code "
						+ "left join (select ycvd.voucher_id,COUNT(1) as detail_qty from yh_cassette_voucher_detail ycvd left join yh_cassette_voucher_info ycvi on ycvi.voucher_id = ycvd.voucher_id where ycvd.voucher_id=ycvi.voucher_id group by ycvd.voucher_id) t on t.voucher_id = ycvi.voucher_id "
						+ " where 1=1 and ydc.catalog = 'cas' ";
				StringBuilder sb = new StringBuilder();
				if (acct_type != null && !acct_type.equals(""))
				{
					sb.append(" and ycvi.acct_type = '" + acct_type + "' ");
				}
				if (hosp_code != null && !hosp_code.equals(""))
				{
					sb.append(" and ycoi.hosp_code = '" + hosp_code + "' ");
				}
				if (voucher_bdate != null && !voucher_bdate.equals(""))
				{
					sb.append(" and ycvi.voucher_date >= '" + voucher_bdate.substring(0, 10) + " 00:00:00' ");
				}
				if (voucher_edate != null && !voucher_edate.equals(""))
				{
					sb.append(" and ycvi.voucher_date <= '" + voucher_edate.substring(0, 10) + " 23:59:59' ");
				}
				if (store_type != null && !store_type.equals(""))
				{
					sb.append(" and ycvi.store_type = '" + store_type + "' ");
				}
				if (confirm_flag != null && !confirm_flag.equals(""))
				{
					sb.append(" and ycvi.confirm_flag = '" + confirm_flag + "' ");
				}
				String orderby = " order by  voucher_date desc";
				List<Object[]> list = session.createSQLQuery((sql + sb + orderby).toString()).setFirstResult(start).setMaxResults(limit).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery(
						"SELECT COUNT(1) FROM yh_cassette_voucher_info ycvi left join yh_cassette_order_info ycoi on ycvi.order_no = ycoi.order_no  where 1=1 " + sb)
						.uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
	};
	
	public boolean updateYhCasVoucherOut(YhCassetteVoucherInfo ycvi)
	{
		boolean flag = false;
		log.info("正在修改YhCassetteVoucherOut....................");
		try
		{
			this.getHibernateTemplate().update(ycvi);
			log.info("保修改成功");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("修改YhCassetteVoucherOut抛出了异常...................");
			flag = false;
		}
		return flag;
	}
	
	@SuppressWarnings("unchecked")
	public PageBean getCasVoucherOrderOutList(final int limit, final int start, final String acct_type, final String voucher_bdate, final String voucher_edate,
			final String confirm_flag)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = "select voucher_id,voucher_no,ycvi.cas_code,yci.cassette_name,acct_type,ydc.name acct_type_name,ycoi.hosp_code,ca.agency_name,ycvi.order_no,voucher_date,voucher_desc,ycvi.confirm_flag "
						+ "from yh_cassette_voucher_info ycvi "
						+ "left join yh_cassette_order_info ycoi on ycvi.order_no = ycoi.order_no "
						+ "left join c_agency ca on ycoi.hosp_code = ca.agency_code  "
						+ "left join yh_dict_code ydc on ydc.code = ycvi.acct_type  "
						+ "left join yh_cassette_info yci on ycvi.cas_code = yci.cassette_code where 1=1 and ydc.catalog = 'cas' ";
				StringBuilder sb = new StringBuilder();
				if (acct_type != null && !acct_type.equals(""))
				{
					sb.append(" and ycvi.acct_type = '" + acct_type + "' ");
				}
				if (voucher_bdate != null && !voucher_bdate.equals(""))
				{
					sb.append(" and voucher_date >= '" + voucher_bdate.substring(0, 10) + " 00:00:00' ");
				}
				if (voucher_edate != null && !voucher_edate.equals(""))
				{
					sb.append(" and voucher_date <= '" + voucher_edate.substring(0, 10) + " 23:59:59' ");
				}
				if (confirm_flag != null && !confirm_flag.equals(""))
				{
					sb.append(" and ycvi.confirm_flag = '" + confirm_flag + "' ");
				}
				List<Object[]> list = session.createSQLQuery((sql + sb).toString()).setFirstResult(start).setMaxResults(limit).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery("SELECT COUNT(1) FROM yh_cassette_voucher_info ycvi  where 1=1 " + sb).uniqueResult().toString()))
						.intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
	};
	
	// 确认药盒出库单
	@SuppressWarnings("unchecked")
	public PageBean execProcCasOutConfirm(final Integer voucherId, final String empId)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				sb.append("exec dbo.yh_CassetteVoucherOutConfirm3 " + voucherId + ",'" + empId + "';");
				List<Object[]> list = session.createSQLQuery(sb.toString()).list();
				return new PageBean(1, list);
			}
		});
	}
	
	// 可出库订单详情
	@SuppressWarnings("unchecked")
	public PageBean getYhCassetteShipOrderList(final int pageSize, final int pageNo)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = "select ycoi.req_id,ycoi.order_no,ycai.asm_id,ycoi.confirm_date,ycoi.hosp_code,ca.agency_name,ycoi.cas_code,yci.cassette_name,ycoi.remark,ycoi.store_type "
						+ "from dbo.yh_cassette_order_info ycoi  "
						+ "left join c_agency ca on ycoi.hosp_code = ca.agency_code "
						+ "left join yh_cassette_info yci on ycoi.cas_code = yci.cassette_code  "
						+ "left join yh_cassette_assemble_info ycai on ycai.order_no = ycoi.order_no "
						+ "left join dbo.yh_cassette_voucher_info ycvi on ycoi.order_no = ycvi.order_no "
//						+ "where ycoi.confirm_flag = '1' and  (ycvi.confirm_flag = '1' and ycvi.acct_type like '1_'  or ycoi.cas_code = 'Z' or (ycoi.cas_code='L' and ycai.asm_id is null))   and ycoi.req_id in (select a.req_id from dbo.yh_cassette_order_info a left join yh_cassette_order_detail b on a.req_id = b.req_id where b.ship_status = '1') order by ycoi.confirm_date desc  ";
						+ "where ycoi.confirm_flag = '1' and  (ycvi.confirm_flag = '1' and ycvi.acct_type like '1_'  or ycoi.cas_code = 'Z' or (ycoi.cas_code='L' and ycai.asm_id is null))   and ycoi.req_id not in (select req_id from dbo.yh_cassette_order_info where order_status = 4)  order by ycoi.confirm_date desc  ";
						Query query = session.createSQLQuery(sql);
				
				List list = query.setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long
						.valueOf(session
								.createSQLQuery(
										"select COUNT(1) from dbo.yh_cassette_order_info ycoi left join c_agency ca on ycoi.hosp_code = ca.agency_code left join yh_cassette_info yci on ycoi.cas_code = yci.cassette_code left join yh_cassette_assemble_info ycai on ycai.order_no = ycoi.order_no left join dbo.yh_cassette_voucher_info ycvi on ycoi.order_no = ycvi.order_no where ycoi.confirm_flag = '1' and  (ycvi.confirm_flag = '1' and ycvi.acct_type like '1_'  or ycoi.cas_code = 'Z' or (ycoi.cas_code='L' and ycai.asm_id is null))   and ycoi.req_id not in (select req_id from dbo.yh_cassette_order_info where order_status = 4)  ")
								.uniqueResult().toString())).intValue();
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	// 获得已审核药盒订单
	@SuppressWarnings("unchecked")
	public PageBean getCasPurchaseInfoApprovedList(final int pageSize, final int pageNo)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = "SELECT ycpi.purchase_id,ycpi.purchase_no,ycpd.cas_color,ycpd.vane,ycpd.cas_qty,ycpi.purchase_date,ycpi.purchase_emp,ycpi.confirm_emp,ycpi.confirm_date,ycpi.supplier_name,ycpi.remark,ycpi.confirm_flag FROM [yh_cassette_purchase_info] ycpi inner join dbo.yh_cassette_purchase_detail ycpd on ycpi.purchase_id = ycpd.purchase_id where confirm_flag = '1' order by ycpi.purchase_date desc ";
				Query query = session.createSQLQuery(sql);
				
				List list = query.setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery("select COUNT(1) from yh_cassette_purchase_info ").uniqueResult().toString())).intValue();
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	public boolean saveCassetteVoucherDetailFromExcel(final YhCassetteVoucherDetail ycvd)
	{
		
		return this.getHibernateTemplate().execute(new HibernateCallback<Boolean>()
		{
			public Boolean doInHibernate(Session session) throws HibernateException, SQLException
			{
				int tip = ycvd.getTip();
				if (ycvd.getCas_id() == null)
				{
					ycvd.setCas_id("");
				}
				String sql = "";
				if (tip == 0)
				{
					sql = "insert into yh_cassette_voucher_detail (voucher_id,item_id,cas_id,cas_qty,cup,vane,slidingholder,partition_plate) values (" + ycvd.getVoucher_id()
							+ ",(select isnull(MAX(item_id),'0')+1 from yh_cassette_voucher_detail where voucher_id = " + ycvd.getVoucher_id() + "),'" + ycvd.getCas_id() + "',"
							+ ycvd.getCas_qty() + ",'" + ycvd.getCup() + "','" + ycvd.getVane() + "','" + ycvd.getSlidingholder() + "','" + ycvd.getPartition_plate() + "')";
				} else
				{
					sql = "insert into yh_cassette_voucher_detail (voucher_id,item_id,cas_id,cas_qty,cup,vane,slidingholder,tip,partition_plate) values (" + ycvd.getVoucher_id()
							+ ",(select isnull(MAX(item_id),'0')+1 from yh_cassette_voucher_detail where voucher_id = " + ycvd.getVoucher_id() + "),'" + ycvd.getCas_id() + "',"
							+ ycvd.getCas_qty() + ",'" + ycvd.getCup() + "','" + ycvd.getVane() + "','" + ycvd.getSlidingholder() + "'," + ycvd.getTip() + ",'"
							+ ycvd.getPartition_plate() + "')";
				}
				int rows = session.createSQLQuery(sql).executeUpdate();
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
	
	// 获取药盒发货单详细
	@SuppressWarnings("unchecked")
	public PageBean getYhCassetteVoucherDetailOutFreeList(final int pageSize, final int pageNo, final String vane, final String casCode,final String storeType)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				StringBuilder cd = new StringBuilder();
				sb
						.append("select cas_id,1 as cas_qty,NULL as drug_goodsname,NULL as drug_name,NULL as drug_spec,NULL as manufacture,cup,vane,slidingholder,tip,partition_plate,NULL as rpm,NULL as asm_remark "
								+ "from dbo.yh_cassette_acct_detail a "
								+ "where (order_no is null or order_no = '') and residue_qty = '1' and (cas_id is not null or cas_id != '') ");
				if (vane != null && !vane.equals(""))
				{
					cd.append(" and a.vane like '%" + vane + "%' ");
				}
				if (casCode != null && !casCode.equals(""))
				{
					cd.append(" and a.cas_code = '" + casCode + "' ");
				}
				if (storeType.equals("3")){
					cd.append(" and a.store_type = '" + storeType + "' ");
				}
				List<Object[]> list = session.createSQLQuery((sb.append(cd)).toString()).setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery(
						"select COUNT(1) from dbo.yh_cassette_acct_detail a where (order_no is null or order_no = '') and residue_qty = '1' " + cd.toString()).uniqueResult()
						.toString())).intValue();
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	// 确认药盒出库单
	@SuppressWarnings("unchecked")
	public PageBean addYhCasVoucherDetailOtherOut(final int voucherId, final String cas_id)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				sb.append("exec dbo.yh_CassetteVoucherUpdateDetailOtherOut " + voucherId + ",'" + cas_id + "';");
				List<Object[]> list = session.createSQLQuery(sb.toString()).list();
				System.out.println(list.get(0)[0]);
				System.out.println(list.get(0)[1]);
				return new PageBean(1, list);
			}
		});
	}
	
	// 确认药盒出库单
	@SuppressWarnings("unchecked")
	public PageBean execProcCasOutConfirmCancel(final Integer voucherId, final String empId)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				sb.append("exec dbo.yh_CassetteVoucherOutConfirmCancel " + voucherId + ",'" + empId + "';");
				List<Object[]> list = session.createSQLQuery(sb.toString()).list();
				return new PageBean(1, list);
			}
		});
	}
	
	// *************************药盒库存*****************************
	// 药盒库存明细导出Excel
	@SuppressWarnings("unchecked")
	public List<Object[]> getYhCassetteInventoryForExcel(final Map<String, String> conditions)
	{
		return (List<Object[]>) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public List<Object[]> doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = "select ROW_NUMBER()OVER(ORDER BY a.vane)as row_num,a.cas_id,d.cassette_name cassette_name,c.agency_name agency_name,a.cup cup,a.vane vane,a.slidingholder slidingholder,a.tip tip,a.partition_plate partition_plate,a.acct_qty from dbo.yh_cassette_acct_detail a left join yh_cassette_order_info b on a.order_no=b.order_no left join c_agency c on b.hosp_code=c.agency_code left join yh_cassette_info d on a.cas_code=d.cassette_code where 1=1 and residue_qty=1";
				String condition = "";
				if (null != conditions.get("cas_code") && !"".equals(conditions.get("cas_code")))
					condition += " AND a.cas_code like '%" + conditions.get("cas_code") + "%'";
				if (null != conditions.get("vane") && !"".equals(conditions.get("vane")))
					condition += " AND a.vane like '%" + conditions.get("vane") + "%'";
				if (null != conditions.get("store_type") && !"".equals(conditions.get("store_type")))
					condition += " AND a.store_type = '" + conditions.get("store_type") + "'";
				
				String orderby = " ORDER BY a.vane";
				
				Query query = session.createSQLQuery(sql + condition + orderby);
				
				return query.list();
			}
		});
	}
	
	/**
	 * 医院信息查询
	 */
	
	@SuppressWarnings("unchecked")
	public PageBean getHospCassetteMachineDao(final Map<String, String> map)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				sb.append("select b.cas_code cas_code,b.machine_type machine_type,b.machine_qty machine_qty,");
				sb.append("c.name name,b.agency_code agency_code,cast(b.first_ship_date as date) first_ship_date,");
				sb.append("cast(b.last_ship_date as date) last_ship_date ");
				sb.append("from dbo.c_agency a ");
				sb.append("LEFT JOIN dbo.yh_hosp_atf_cas_info b on a.agency_code = b.hosp_code ");
				sb.append("LEFT JOIN dbo.yh_dict_code c on c.code = b.prop_type ");
				sb.append("where b.hosp_code = '" + map.get("hosp_code") + "' ");
				sb.append("and c.catalog= 'prop_type'");
				String sql = sb.toString();
				List<Object[]> listQuery = session.createSQLQuery(sql).list();
				return new PageBean(1, listQuery);
			}
		});
	}
	
	/**
	 * 医院已发药盒
	 */
	@SuppressWarnings("unchecked")
	public PageBean getHospCassetteDetailsDao(final int limit, final int start, final String hospCode)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				// StringBuilder sb = new StringBuilder();
				// sb.append("select  b.cassette_color cassette_color,a.machine_cas_qty machine_cas_qty,");
				// sb.append("a.real_cas_qty real_cas_qty,");
				// sb.append("a.surplus_cas_qty surplus_cas_qty ");
				// sb.append("from dbo.yh_hosp_atf_cas_info a ");
				// sb.append("left join dbo.yh_cassette_info b on a.cas_code=b.cassette_code ");
				// sb.append("where a.hosp_code='"+hospCode+"' ");
				//				
				// SQLQuery query = (SQLQuery)
				// session.createSQLQuery(sb.toString());
				//				
				// List list =
				// query.setFirstResult(start).setMaxResults(limit).list();
				//				
				// int totalProperty = 3;
				// return new PageBean(totalProperty, list);
				StringBuilder sb = new StringBuilder();
				sb.append("exec yh_CassetteOrderToHospSummary '" + hospCode + "' ");
				List<Object[]> list = session.createSQLQuery(sb.toString()).list();
				return new PageBean(1, list);
			}
		});
	}
	
	/**
	 * 药盒发货记录
	 */
	@SuppressWarnings("unchecked")
	public PageBean getSendCasListDao(final int pageSize, final int pageNo, final String hospCode, final String dateStart, final String dateEnd)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				StringBuilder cd = new StringBuilder();
				sb.append("select a.link_no a_link_no, cast(a.occ_date as DATE) a_occ_date,f.name f_name,");
				sb.append("sum(a.cas_qty) a_cas_qty,a.cas_code a_cas_code ");
				sb.append("from dbo.yh_cassette_hosp_detail a ");
				sb.append("left join dbo.yh_dict_code f on a.op_type=f.code ");
				sb.append("where a.hosp_code='" + hospCode + "' ");
				cd.append("and a.hosp_code='" + hospCode + "' ");
				sb.append("and f.deleted_flag='0' ");
				sb.append("and f.catalog='order' ");
				if (dateStart != null && dateStart.length() > 6)
				{
					sb.append("and a.occ_date>='" + dateStart + "' ");
					cd.append("and a.occ_date>='" + dateStart + "' ");
				}
				if (dateEnd != null && dateEnd.length() > 6)
				{
					String dateOfEnd = dateEnd.substring(0, 10);
					String second = "T23:59:59";
					dateOfEnd = dateOfEnd + second;
					sb.append("and a.occ_date<='" + dateOfEnd + "' ");
					cd.append("and a.occ_date<='" + dateOfEnd + "' ");
				}
				sb.append("group by a.link_no,a.occ_date,f.name,a.cas_code ");
//				SQLQuery query = (SQLQuery) session.createSQLQuery(sb.toString());
//				List list = query.setFirstResult(pageNo).setMaxResults(pageSize).list();
//				int totalProperty = 1;
//				return new PageBean(totalProperty, list);
				
				List<Object[]> list = session.createSQLQuery(sb.toString()).setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery(
						"SELECT  COUNT(1) FROM (" + sb.toString()+") a").uniqueResult()
						.toString())).intValue();
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getOrderDetailDao(final int pageSize, final int pageNo, final Map<String, Object> map)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				sb.append("SELECT distinct(form_emp) emp,form_emp FROM dbo.yh_cassette_order_info ");
				sb.append("where req_id=" + (Integer) map.get("req_id") + " ");
				sb.append("and order_no='" + map.get("order_no").toString() + "' ");
				String sql = sb.toString();
				List<Object[]> listQuery = session.createSQLQuery(sql).list();
				return new PageBean(1, listQuery);
			}
		});
		
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getYhCasInventoryQuery(final int pageSize, final int pageNo, final Map<String, String> map)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				// StringBuilder sb = new StringBuilder();
				// StringBuilder countsb = new StringBuilder();
				// sb.append("exec dbo.yh_QueryCasStoreAcct ");
				// if(null!=map.get("cas_code")&&!"".equals(map.get("cas_code"))){
				// sb.append("'"+map.get("cas_code")+"', ");
				// }
				// else{
				// sb.append("'',");
				// }
				// if(null!=map.get("vane")&&!"".equals(map.get("vane"))){
				// sb.append("'"+map.get("vane")+"' ");
				// }
				// else{
				// sb.append("'' ");
				// }
				// String sql =
				// "select a.cas_id,d.cassette_name cassette_name,c.agency_name agency_name,a.cup cup,a.vane vane,a.slidingholder slidingholder,a.tip tip,a.partition_plate partition_plate,a.acct_qty from dbo.yh_cassette_acct_detail a left join yh_cassette_order_info b on a.order_no=b.order_no left join c_agency c on b.hosp_code=c.agency_code left join yh_cassette_info d on a.cas_code=d.cassette_code where 1=1 and residue_qty = 1 and a.acct_type like '1_' ";//jap
				String sql = "select a.cas_id,d.cassette_name cassette_name,c.agency_name agency_name,a.cup cup,a.vane vane,a.slidingholder slidingholder,a.tip tip,a.partition_plate partition_plate,a.acct_qty from dbo.yh_cassette_acct_detail a left join yh_cassette_order_info b on a.order_no=b.order_no left join c_agency c on b.hosp_code=c.agency_code left join yh_cassette_info d on a.cas_code=d.cassette_code where 1=1 and residue_qty = 1 and a.acct_type like '1_' ";
				StringBuilder sb = new StringBuilder();
				if (null != map.get("cas_id") && !"".equals(map.get("cas_id")))
				{
					sb.append(" and a.cas_id = '" + map.get("cas_id") + "' ");
				}
				if (null != map.get("cas_code") && !"".equals(map.get("cas_code")))
				{
					sb.append(" and a.cas_code = '" + map.get("cas_code") + "' ");
				}
				if (null != map.get("vane") && !"".equals(map.get("vane")))
				{
					sb.append(" and a.vane = '" + map.get("vane") + "' ");
				}
				if (null != map.get("store_type") && !"".equals(map.get("store_type")))
				{
					sb.append(" and a.store_type = '" + map.get("store_type") + "' ");
				}
				String orderby = " ORDER BY a.cas_id ";
				List<Object[]> list = session.createSQLQuery(sql + sb + orderby).setFirstResult(pageNo).setMaxResults(pageSize).list();
				String countsql = "select count(1) from dbo.yh_cassette_acct_detail a left join yh_cassette_order_info b on a.order_no=b.order_no left join c_agency c on b.hosp_code=c.agency_code left join yh_cassette_info d on a.cas_code=d.cassette_code where 1=1 and residue_qty = 1 and a.acct_type like '1_'";
				int totalProperty = (Long.valueOf(session.createSQLQuery(countsql + sb).uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getYhCasInventoryQueryDetail(final int pageSize, final int pageNo, final Map<String, String> map)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				StringBuilder countsb = new StringBuilder();
				sb.append("exec [dbo].[yh_QueryCasAcctDetail]");
				sb.append("'" + map.get("cas_id") + "',");
				sb.append("'" + map.get("cas_code") + "'");
				countsb.append("select count(*) from yh_cassette_acct_detail");
				countsb.append(" where cas_id='" + map.get("cas_id") + "' ");
				countsb.append(" and cas_code='" + map.get("cas_code") + "'");
				List<Object[]> list = session.createSQLQuery(sb.toString()).setFirstResult(pageNo).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery(countsb.toString()).uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public ArrayList<Object[]> getYhCasInventoryQueryDetailExcel(final int pageSize, final int pageNo, final Map<String, Object> map)
	{
		return (ArrayList<Object[]>) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public List<Object[]> doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				StringBuilder countsb = new StringBuilder();
				sb.append("exec [dbo].[yh_QueryCasAcctDetail]");
				if (null != map.get("cas_id"))
				{
					sb.append(map.get("cas_id") + " ");
				}
				if (null != map.get("cas_code"))
				{
					sb.append(map.get("cas_code") + " ");
				}
				countsb.append("select COUNT(*) from dbo.yh_c_acct_detail");
				if (map.get("part_code") != null && !map.get("part_code").equals(""))
				{
					countsb.append(" where part_code = '" + map.get("part_code") + "' ");
				}
				if (map.get("part_spec") != null && !map.get("part_spec").equals(""))
				{
					countsb.append(" and part_spec = '" + map.get("part_spec") + "' ");
				}
				
				// List<Object[]> list =
				// session.createSQLQuery(sb.toString()).setFirstResult(pageNo).list();
				// countsb.append("select count(*) from yh_cassette_acct_detail");
				// countsb.append(" where cas_id='"+map.get("cas_id")+"' ");
				// countsb.append(" and cas_code='"+map.get("cas_code")+"'");
				// List<Object[]> list =
				// session.createSQLQuery(sb.toString()).setFirstResult(pageNo).list();
				// int totalProperty =
				// (Long.valueOf(session.createSQLQuery(countsb.toString()).uniqueResult().toString()))
				// .intValue();// 获得总条数
				List<Object[]> list = session.createSQLQuery(sb.toString()).setFirstResult(pageNo).list();
				return (ArrayList) list;
				// return new PageBean(totalProperty, list);
			}
		});
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public ArrayList<Object[]> getYhCasInventoryQueryArr(final int pageSize, final int pageNo, final Map<String, Object> map)
	{
		return (ArrayList) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public ArrayList doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				StringBuilder countsb = new StringBuilder();
				sb.append("exec yh_QueryCasAcctDetail '");
				if (map.get("cas_info") != null && !map.get("cas_info").equals(""))
				{
					sb.append(map.get("cas_info") + " ");
				} else
				{
					sb.append("<root> ");
				}
				sb.append("<tp>" + pageSize + "</tp>");
				sb.append("</root>';");
				countsb.append("select  count(*) from  dbo.yh_cassette_acct_detail");
				List<Object[]> list = session.createSQLQuery(sb.toString()).setFirstResult(pageNo).list();
				// int totalProperty =
				// (Long.valueOf(session.createSQLQuery(countsb.toString()).uniqueResult().toString()))
				// .intValue();// 获得总条数
				return (ArrayList) list;
			}
		});
	}
	
	// 药盒订单
	// 订单复制
	@SuppressWarnings("unchecked")
	public PageBean execCasOrderDetailCopy(final String orderNo,final String casCode, final int reqId)
	{
		
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				sb.append("exec yh_CassetteOrderDetailCopy '" + orderNo + "','" + casCode + "'," + reqId + ";");
				List<Object[]> list = session.createSQLQuery(sb.toString()).list();
				return new PageBean(1, list);
			}
		});
	}
	
	// 药盒发货单
	@SuppressWarnings("unchecked")
	public List<Object[]> getYhCasShipDetailForExcel(final Map<String, String> conditions)
	{
		return (List<Object[]>) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public List<Object[]> doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = "SELECT ROW_NUMBER()OVER(ORDER BY SHIPDETAIL.ship_status, SHIPDETAIL.cas_spec)as row_num,SHIPDETAIL.cas_id,SHIPDETAIL.cas_qty,DRUGINFO.drug_goodsname,DRUGINFO.drug_name,DRUGINFO.drug_spec,MANUFACTURE.name AS manufacture,	 ORDERDETAIL.cup,ORDERDETAIL.vane,ORDERDETAIL.slidingholder,ORDERDETAIL.tip,ORDERDETAIL.partition_plate,ORDERDETAIL.rpm,cas_remark FROM dbo.yh_cassette_ship_detail SHIPDETAIL LEFT JOIN dbo.yh_cassette_info CASSETTEINFO ON CASSETTEINFO.cassette_code = SHIPDETAIL.cas_code LEFT JOIN dbo.yh_druginfo DRUGINFO ON DRUGINFO.drug_code = SHIPDETAIL.drug_code LEFT JOIN dbo.yh_manufacture MANUFACTURE ON MANUFACTURE.code = DRUGINFO.manufacture LEFT JOIN dbo.yh_cassette_ship_info SHIPINFO ON SHIPINFO.ship_id = SHIPDETAIL.ship_id LEFT JOIN dbo.yh_cassette_order_info ORDERINFO ON ORDERINFO.order_no = SHIPINFO.order_no LEFT JOIN dbo.yh_cassette_order_detail ORDERDETAIL ON ORDERDETAIL.req_id = ORDERINFO.req_id AND ORDERDETAIL.cas_id = SHIPDETAIL.cas_id WHERE 1 = 1 ";
				String condition = "";
				if (null != conditions.get("ship_no") && !"".equals(conditions.get("ship_no")))
					condition += " AND SHIPINFO.ship_no = '" + conditions.get("ship_no") + "'";
				
				String orderby = " ORDER BY SHIPDETAIL.ship_status, SHIPDETAIL.cas_spec ";
				
				Query query = session.createSQLQuery(sql + condition + orderby);
				
				return query.list();
			}
		});
	}
	
	// 导出Excel
	@SuppressWarnings("unchecked")
	public List<Object[]> getExportExcelOrderInfo(final Map<String, String> conditions)
	{
		return (List<Object[]>) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public List<Object[]> doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = "SELECT a.order_no,b.agency_name as hosp_name,a.machine_qty,a.cas_code,a.order_type,(select COUNT(1) from yh_cassette_order_detail where req_id=a.req_id) as qty,a.order_date,c.name as order_emp_name,a.drug_sample_date,a.drug_sample,a.whether_oem,a.confirm_flag,a.order_status,e.name as from_name,a.plan_ship_date,a.real_ship_date,a.remark FROM dbo.yh_cassette_order_info a left join dbo.c_agency b on a.hosp_code=b.agency_code left join dbo.xt_employee c on a.order_emp = c.code   left join c_project_info d on a.prj_code = d.prj_code   left join dbo.xt_employee e on a.form_emp = e.code where 1=1 ";
				String condition = "";
				if (null != conditions.get("hosp_code") && !"".equals(conditions.get("hosp_code")))
				{
					condition += " and a.hosp_code='" + conditions.get("hosp_code") + "' ";
				}
				if (null != conditions.get("order_bdate") && !"".equals(conditions.get("order_bdate")))
				{
					condition += " and a.order_date >='" + conditions.get("order_bdate").substring(0, 10) + " 00:00:00' ";
				}
				if (null != conditions.get("order_edate") && !"".equals(conditions.get("order_edate")))
				{
					condition += " and a.order_date <='" + conditions.get("order_edate").substring(0, 10) + " 23:59:59' ";
				}
				if (null != conditions.get("order_status") && !"".equals(conditions.get("order_status")))
				{
					condition += " and a.order_status ='" + conditions.get("order_status") + "' ";
				}
				if (null != conditions.get("confirm_flag") && !"".equals(conditions.get("confirm_flag")))
				{
					condition += " and a.confirm_flag = '" + conditions.get("confirm_flag") + "' ";
				}
				if (null != conditions.get("cas_code") && !"".equals(conditions.get("cas_code")))
				{
					condition += " and a.cas_code = '" + conditions.get("cas_code") + "' ";
				}
				if (null != conditions.get("ship_status") && !"".equals(conditions.get("ship_status")))
				{
					condition += " and a.order_status != '" + conditions.get("ship_status") + "' and a.order_status !='5' ";
				}
				if (null != conditions.get("whether_pay") && !"".equals(conditions.get("whether_pay")))
				{
					condition += " and a.whether_pay = '" + conditions.get("whether_pay") + "'";
				}
				String orderby = " order by a.req_id desc ";
				Query query = session.createSQLQuery(sql + condition + orderby);
				return query.list();
			}
		});
	}
	
	// 零件出入库汇总
	@SuppressWarnings("unchecked")
	public PageBean getCasPartInOutCollectList(final int pageSize, final int pageNo, final Map<String, String> conditions)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = " select a.part_code,info.part_name,a.part_spec,[1_in]=sum(case when month(a.confirm_date)=1 then case when acct_type like '1_' then acct_qty ELSE 0 END else 0 end),[1_out]=sum(case when month(a.confirm_date)=1 then case when acct_type like '2_' then acct_qty ELSE 0 END else 0 end),[2_in]=sum(case when month(a.confirm_date)=2 then case when acct_type like '1_' then acct_qty ELSE 0 END else 0 end),[2_out]=sum(case when month(a.confirm_date)=2 then case when acct_type like '2_' then acct_qty ELSE 0 END else 0 end),[3_in]=sum(case when (month(a.confirm_date)=3 or month(a.confirm_date) IS null) then case when acct_type like '1_' then acct_qty ELSE 0 END else 0 end),[3_out]=sum(case when (month(a.confirm_date)=3 or month(a.confirm_date) IS null) then case when acct_type like '2_' then acct_qty ELSE 0 END else 0 end),[4_in]=sum(case when month(a.confirm_date)=4 then case when acct_type like '1_' then acct_qty ELSE 0 END else 0 end),[4_out]=sum(case when month(a.confirm_date)=4 then case when acct_type like '2_' then acct_qty ELSE 0 END else 0 end),[5_in]=sum(case when month(a.confirm_date)=5 then case when acct_type like '1_' then acct_qty ELSE 0 END else 0 end),[5_out]=sum(case when month(a.confirm_date)=5 then case when acct_type like '2_' then acct_qty ELSE 0 END else 0 end),[6_in]=sum(case when month(a.confirm_date)=6 then case when acct_type like '1_' then acct_qty ELSE 0 END else 0 end),[6_out]=sum(case when month(a.confirm_date)=6 then case when acct_type like '2_' then acct_qty ELSE 0 END else 0 end),[7_in]=sum(case when month(a.confirm_date)=7 then case when acct_type like '1_' then acct_qty ELSE 0 END else 0 end),[7_out]=sum(case when month(a.confirm_date)=7 then case when acct_type like '2_' then acct_qty ELSE 0 END else 0 end),[8_in]=sum(case when month(a.confirm_date)=8 then case when acct_type like '1_' then acct_qty ELSE 0 END else 0 end),[8_out]=sum(case when month(a.confirm_date)=8 then case when acct_type like '2_' then acct_qty ELSE 0 END else 0 end),[9_in]=sum(case when month(a.confirm_date)=9 then case when acct_type like '1_' then acct_qty ELSE 0 END else 0 end),[9_out]=sum(case when month(a.confirm_date)=9 then case when acct_type like '2_' then acct_qty ELSE 0 END else 0 end),[10_in]=sum(case when month(a.confirm_date)=10 then case when acct_type like '1_' then acct_qty ELSE 0 END else 0 end),[10_out]=sum(case when month(a.confirm_date)=10 then case when acct_type like '2_' then acct_qty ELSE 0 END else 0 end),[11_in]=sum(case when month(a.confirm_date)=11 then case when acct_type like '1_' then acct_qty ELSE 0 END else 0 end),[11_out]=sum(case when month(a.confirm_date)=11 then case when acct_type like '2_' then acct_qty ELSE 0 END else 0 end),[12_in]=sum(case when month(a.confirm_date)=12 then case when acct_type like '1_' then acct_qty ELSE 0 END else 0 end),[12_out]=sum(case when month(a.confirm_date)=12 then case when acct_type like '2_' then acct_qty ELSE 0 END else 0 end) from dbo.yh_part_acct_detail a left join dbo.yh_partinfo info on info.part_code = a.part_code left join dbo.yh_part_type type on type.part_type = info.part_type and type.part_subtype = a.part_spec where 1=1 ";
				String condition = "";
				if (null != conditions.get("year") && !"".equals(conditions.get("year")))
					condition += " and year(a.confirm_date)= " + conditions.get("year") + " ";
				String groupby = " group by a.part_code,info.part_name,a.part_spec ";
				Query query = session.createSQLQuery(sql + condition + groupby);
				List list = query.setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery("select count(distinct(part_spec)) from yh_part_acct_detail a  where 1=1 " + condition).uniqueResult()
						.toString())).intValue();
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	// 药盒装配汇总
	@SuppressWarnings("unchecked")
	public PageBean getCasAsmCollectList(final int pageSize, final int pageNo, final Map<String, String> conditions)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				// String sql =
				// " select MONTH(asm_date) as month,a.hosp_code,c.agency_name,COUNT(distinct(a.asm_id)) as asm_count,COUNT(b.asm_id) as cas_count from dbo.yh_cassette_assemble_info a  left join yh_cassette_assemble_detail b on a.asm_id = b.asm_id  left join dbo.c_agency c on a.hosp_code = c.agency_code  where 1=1 ";
				// String condition = "";
				// String having = "";
				// if(null != conditions.get("year") &&
				// !"".equals(conditions.get("year"))){
				// condition+=" and year(asm_date) = " +
				// conditions.get("year") + " ";
				// }else{
				// Calendar cal = Calendar.getInstance();
				// conditions.put("year", cal.get(Calendar.YEAR)+"");
				// condition
				// +=" and year(asm_date) = "+conditions.get("year")+" ";
				// }
				// if(null != conditions.get("month") &&
				// !"".equals(conditions.get("month")))
				// having+=" and MONTH(asm_date) = " +
				// conditions.get("month") + " ";
				// String groupby =
				// " group by  MONTH(asm_date),a.hosp_code,c.agency_name  having 1=1 ";
				// Query query =
				// session.createSQLQuery(sql+condition+groupby +
				// having);
				// List list =
				// query.setFirstResult(pageNo).setMaxResults(pageSize).list();
				// int totalProperty =
				// (Long.valueOf(session.createSQLQuery("select count(*) from(select MONTH(asm_date) as month,a.hosp_code,c.agency_name,COUNT(distinct(a.asm_id)) as asm_count,COUNT(b.asm_id) as cas_count from dbo.yh_cassette_assemble_info a  left join yh_cassette_assemble_detail b on a.asm_id = b.asm_id  left join dbo.c_agency c on a.hosp_code = c.agency_code  where year(asm_date) = "+conditions.get("year")+"  group by  MONTH(asm_date),a.hosp_code,c.agency_name having 1=1  "+having+") AA ").uniqueResult().toString())).intValue();
				// return new PageBean(totalProperty, list);
				String sql = " select a.hosp_code,c.agency_name,COUNT(distinct(a.asm_id)) as asm_count,COUNT(b.asm_id) as cas_count from dbo.yh_cassette_assemble_info a left join yh_cassette_assemble_detail b on a.asm_id = b.asm_id  left join dbo.c_agency c on a.hosp_code = c.agency_code  where 1=1 ";
				String condition = "";
				String having = "";
				// if(null != conditions.get("year") &&
				// !"".equals(conditions.get("year"))){
				// condition+=" and year(asm_date) = " +
				// conditions.get("year") + " ";
				// }else{
				// Calendar cal = Calendar.getInstance();
				// conditions.put("year", cal.get(Calendar.YEAR)+"");
				// condition
				// +=" and year(asm_date) = "+conditions.get("year")+" ";
				// }
				// if(null != conditions.get("year") &&
				// !"".equals(conditions.get("year")))
				// condition+=" and year(a.confirm_date)= " +
				// conditions.get("year") + " ";
				// if(null != conditions.get("month") &&
				// !"".equals(conditions.get("month")))
				// having+=" and MONTH(asm_date) = " +
				// conditions.get("month").toString() + " ";
				// if(null != conditions.get("hosp_code") &&
				// !"".equals(conditions.get("hosp_code")))
				// having+=" and a.hosp_code = " +
				// conditions.get("hosp_code") + " ";
				if (null != conditions.get("begin_date") && !"".equals(conditions.get("begin_date")))
					condition += " and a.confirm_date > '" + conditions.get("begin_date") + "' ";
				if (null != conditions.get("end_date") && !"".equals(conditions.get("end_date")))
					condition += " and a.confirm_date < '" + conditions.get("end_date") + "' ";
				String groupby = " group by  a.hosp_code,c.agency_name,a.asm_no having 1=1 ";
				Query query = session.createSQLQuery(sql + condition + groupby + having);
				List list = query.setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long
						.valueOf(session
								.createSQLQuery(
										"select count(*) from(select MONTH(asm_date) as month,a.hosp_code,c.agency_name,COUNT(distinct(a.asm_id)) as asm_count,COUNT(b.asm_id) as cas_count from dbo.yh_cassette_assemble_info a  left join yh_cassette_assemble_detail b on a.asm_id = b.asm_id  left join dbo.c_agency c on a.hosp_code = c.agency_code  where year(asm_date) = "
												+ conditions.get("year") + "  group by  MONTH(asm_date),a.hosp_code,c.agency_name having 1=1  " + having + ") AA ").uniqueResult()
								.toString())).intValue();
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	// 零件出入库汇总
	@SuppressWarnings("unchecked")
	public List<Object[]> getCasPartInOutCollectListForExcel(final Map<String, String> conditions)
	{
		return (List<Object[]>) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public List<Object[]> doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = " select a.part_code,info.part_name,a.part_spec,[1_in]=sum(case when month(a.confirm_date)=1 then case when acct_type like '1_' then acct_qty ELSE 0 END else 0 end),[1_out]=sum(case when month(a.confirm_date)=1 then case when acct_type like '2_' then acct_qty ELSE 0 END else 0 end),[2_in]=sum(case when month(a.confirm_date)=2 then case when acct_type like '1_' then acct_qty ELSE 0 END else 0 end),[2_out]=sum(case when month(a.confirm_date)=2 then case when acct_type like '2_' then acct_qty ELSE 0 END else 0 end),[3_in]=sum(case when (month(a.confirm_date)=3 or month(a.confirm_date) IS null) then case when acct_type like '1_' then acct_qty ELSE 0 END else 0 end),[3_out]=sum(case when (month(a.confirm_date)=3 or month(a.confirm_date) IS null) then case when acct_type like '2_' then acct_qty ELSE 0 END else 0 end),[4_in]=sum(case when month(a.confirm_date)=4 then case when acct_type like '1_' then acct_qty ELSE 0 END else 0 end),[4_out]=sum(case when month(a.confirm_date)=4 then case when acct_type like '2_' then acct_qty ELSE 0 END else 0 end),[5_in]=sum(case when month(a.confirm_date)=5 then case when acct_type like '1_' then acct_qty ELSE 0 END else 0 end),[5_out]=sum(case when month(a.confirm_date)=5 then case when acct_type like '2_' then acct_qty ELSE 0 END else 0 end),[6_in]=sum(case when month(a.confirm_date)=6 then case when acct_type like '1_' then acct_qty ELSE 0 END else 0 end),[6_out]=sum(case when month(a.confirm_date)=6 then case when acct_type like '2_' then acct_qty ELSE 0 END else 0 end),[7_in]=sum(case when month(a.confirm_date)=7 then case when acct_type like '1_' then acct_qty ELSE 0 END else 0 end),[7_out]=sum(case when month(a.confirm_date)=7 then case when acct_type like '2_' then acct_qty ELSE 0 END else 0 end),[8_in]=sum(case when month(a.confirm_date)=8 then case when acct_type like '1_' then acct_qty ELSE 0 END else 0 end),[8_out]=sum(case when month(a.confirm_date)=8 then case when acct_type like '2_' then acct_qty ELSE 0 END else 0 end),[9_in]=sum(case when month(a.confirm_date)=9 then case when acct_type like '1_' then acct_qty ELSE 0 END else 0 end),[9_out]=sum(case when month(a.confirm_date)=9 then case when acct_type like '2_' then acct_qty ELSE 0 END else 0 end),[10_in]=sum(case when month(a.confirm_date)=10 then case when acct_type like '1_' then acct_qty ELSE 0 END else 0 end),[10_out]=sum(case when month(a.confirm_date)=10 then case when acct_type like '2_' then acct_qty ELSE 0 END else 0 end),[11_in]=sum(case when month(a.confirm_date)=11 then case when acct_type like '1_' then acct_qty ELSE 0 END else 0 end),[11_out]=sum(case when month(a.confirm_date)=11 then case when acct_type like '2_' then acct_qty ELSE 0 END else 0 end),[12_in]=sum(case when month(a.confirm_date)=12 then case when acct_type like '1_' then acct_qty ELSE 0 END else 0 end),[12_out]=sum(case when month(a.confirm_date)=12 then case when acct_type like '2_' then acct_qty ELSE 0 END else 0 end) from dbo.yh_part_acct_detail a left join dbo.yh_partinfo info on info.part_code = a.part_code left join dbo.yh_part_type type on type.part_type = info.part_type and type.part_subtype = a.part_spec where 1=1 ";
				String condition = "";
				if (null != conditions.get("year") && !"".equals(conditions.get("year")))
					condition += " and year(a.confirm_date)= " + conditions.get("year") + " ";
				String groupby = " group by a.part_code,info.part_name,a.part_spec ";
				Query query = session.createSQLQuery(sql + condition + groupby);
				List list = query.list();
				return list;
			}
		});
	}
	
	// 药盒装配汇总明细
	@SuppressWarnings("unchecked")
	public PageBean getCasAsmCollectDetail(final int pageSize, final int pageNo, final Map<String, String> conditions)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = " select a.hosp_code,c.agency_name,a.asm_no,COUNT(distinct(a.asm_id)) as asm_count,COUNT(b.asm_id) as cas_count from dbo.yh_cassette_assemble_info a  left join yh_cassette_assemble_detail b on a.asm_id = b.asm_id  left join dbo.c_agency c on a.hosp_code = c.agency_code  where 1=1 ";
				String condition = "";
				String having = "";
				// if(null != conditions.get("year") &&
				// !"".equals(conditions.get("year"))){
				// condition+=" and year(asm_date) = " +
				// conditions.get("year") + " ";
				// }else{
				// Calendar cal = Calendar.getInstance();
				// conditions.put("year", cal.get(Calendar.YEAR)+"");
				// condition
				// +=" and year(asm_date) = "+conditions.get("year")+" ";
				// }
				// if(null != conditions.get("month") &&
				// !"".equals(conditions.get("month")))
				// having+=" and MONTH(asm_date) = " +
				// conditions.get("month").toString() + " ";
				if (null != conditions.get("begin_date") && !"".equals(conditions.get("begin_date")))
					condition += " and a.confirm_date > '" + conditions.get("begin_date") + "' ";
				if (null != conditions.get("end_date") && !"".equals(conditions.get("end_date")))
					condition += " and a.confirm_date < '" + conditions.get("end_date") + "' ";
				if (null != conditions.get("hosp_code") && !"".equals(conditions.get("hosp_code")))
					having += " and a.hosp_code = " + conditions.get("hosp_code") + " ";
				String groupby = " group by  a.hosp_code,c.agency_name,a.asm_no  having 1=1 ";
				Query query = session.createSQLQuery(sql + condition + groupby + having);
				List list = query.setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long
						.valueOf(session
								.createSQLQuery(
										"select count(*) from(select MONTH(asm_date) as month,a.hosp_code,c.agency_name,COUNT(distinct(a.asm_id)) as asm_count,COUNT(b.asm_id) as cas_count from dbo.yh_cassette_assemble_info a  left join yh_cassette_assemble_detail b on a.asm_id = b.asm_id  left join dbo.c_agency c on a.hosp_code = c.agency_code  where year(asm_date) = "
												+ conditions.get("year") + "  group by  MONTH(asm_date),a.hosp_code,c.agency_name having 1=1  " + having + ") AA ").uniqueResult()
								.toString())).intValue();
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	// 药盒装配汇总
	@SuppressWarnings("unchecked")
	public List<Object[]> getCasAsmCollectListForExcel(final Map<String, String> conditions)
	{
		return (List<Object[]>) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public List<Object[]> doInHibernate(Session session) throws HibernateException, SQLException
			{
				// String sql =
				// " select MONTH(asm_date) as month,a.hosp_code,c.agency_name,COUNT(distinct(a.asm_id)) as asm_count,COUNT(b.asm_id) as cas_count from dbo.yh_cassette_assemble_info a  left join yh_cassette_assemble_detail b on a.asm_id = b.asm_id  left join dbo.c_agency c on a.hosp_code = c.agency_code  where 1=1 ";
				String sql = " select a.hosp_code,c.agency_name,COUNT(distinct(a.asm_id)) as asm_count,COUNT(b.asm_id) as cas_count from dbo.yh_cassette_assemble_info a  left join yh_cassette_assemble_detail b on a.asm_id = b.asm_id  left join dbo.c_agency c on a.hosp_code = c.agency_code  where 1=1 ";
				String condition = "";
				String having = "";
				// if(null != conditions.get("year") &&
				// !"".equals(conditions.get("year"))){
				// condition+=" and year(asm_date) = " +
				// conditions.get("year") + " ";
				// }else{
				// Calendar cal = Calendar.getInstance();
				// conditions.put("year", cal.get(Calendar.YEAR)+"");
				// condition
				// +=" and year(asm_date) = "+conditions.get("year")+" ";
				// }
				// if(null != conditions.get("year") &&
				// !"".equals(conditions.get("year")))
				// condition+=" and year(a.confirm_date)= " +
				// conditions.get("year") + " ";
				// if(null != conditions.get("month") &&
				// !"".equals(conditions.get("month")))
				// having+=" and MONTH(asm_date) = " +
				// conditions.get("month").toString() + " ";
				// if(null != conditions.get("hosp_code") &&
				// !"".equals(conditions.get("hosp_code")))
				// having+=" and a.hosp_code = " +
				// conditions.get("hosp_code") + " ";
				if (null != conditions.get("begin_date") && !"".equals(conditions.get("begin_date")))
					condition += " and a.confirm_date > '" + conditions.get("begin_date") + "' ";
				if (null != conditions.get("end_date") && !"".equals(conditions.get("end_date")))
					condition += " and a.confirm_date < '" + conditions.get("end_date") + "' ";
				if (null != conditions.get("hosp_code") && !"".equals(conditions.get("hosp_code")))
					having += " and a.hosp_code = " + conditions.get("hosp_code") + " ";
				String groupby = " group by  a.hosp_code,c.agency_name,a.asm_no  having 1=1 ";
				Query query = session.createSQLQuery(sql + condition + groupby + having);
				List list = query.list();
				return list;
			}
		});
	}
	
	// 查找order_no
	@SuppressWarnings("unchecked")
	public PageBean getCasVoucherOutOrderNo(final Map<String, Object> map)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				// StringBuilder sb = new StringBuilder();
				// String sql =
				// " select distinct(order_no) from dbo.yh_cassette_voucher_info where 1=1  ";
				// if(map.get("order_no")!=null &&
				// !map.get("order_no").equals("")){
				//					
				// }
				// Query query = session.createSQLQuery(sql);
				// List list = query.list();
				// int totalProperty =
				// (Long.valueOf(session.createSQLQuery("select count(distinct(order_no)) from dbo.yh_cassette_voucher_info where acct_type like '2_' "
				// ).uniqueResult().toString())).intValue();
				// return new PageBean(totalProperty, list);
				StringBuilder sb = new StringBuilder();
				sb.append(" select COUNT(order_no) from dbo.yh_cassette_voucher_info where 1=1  and acct_type = 20 ");
				if (map.get("order_no") != null && !map.get("order_no").equals(""))
				{
					sb.append("and order_no = '" + map.get("order_no") + "' ");
				}
				List<Object[]> list = session.createSQLQuery(sb.toString()).list();
				return new PageBean(1, list);
			}
		});
	}
	
	// 药盒发货
	// 获得代理商报表
	@SuppressWarnings("unchecked")
	public List<Object[]> getCassetteShipForEmail(final String id)
	{
		
		return (List<Object[]>) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public List<Object[]> doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = "EXEC xydy.dbo.yh_CassetteShipReport  " + id + " ";
				Query query = session.createSQLQuery(sql);
				return query.list();
			}
		});
		
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public String getEmpByShipInfo(final String id)
	{
		return (String) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public String doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = "select b.order_emp from yh_cassette_ship_info a left join yh_cassette_order_info b on b.order_no = a.order_no where ship_id = '" + id + "'";
				SQLQuery query = (SQLQuery) session.createSQLQuery(sql);
				return query.uniqueResult().toString();
			}
		});
	}
	
	/**
	 * Bridge END
	 */
	
	/**
	 * Pumbaa 药盒发货
	 */
	// 获得药盒发货单列表(分页+条件)
	@SuppressWarnings("unchecked")
	public PageBean getYhCassetteShipInfoPage(final int pageSize, final int pageNo, final Map<String, String> conditions)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				// String sql =
				// "SELECT SHIPINFO.ship_id,SHIPINFO.ship_no,SHIPINFO.hosp_code,SHIPINFO.ship_date,SHIPINFO.ship_emp,SHIPINFO.order_no,SHIPINFO.order_date,SHIPINFO.confirm_flag,SHIPINFO.confirm_emp,SHIPINFO.confirm_date,SHIPINFO.track_no,SHIPINFO.remark,SHIPINFO.machine_type,SHIPINFO.machine_qty, AGENCY.agency_name AS hosp_code_ref, EMPLOYEE1.name AS ship_emp_ref, EMPLOYEE2.name AS confirm_emp_ref, ORDERINFO.order_type AS order_type, ORDERINFO.whether_oem FROM dbo.yh_cassette_ship_info SHIPINFO LEFT JOIN dbo.c_agency AGENCY ON AGENCY.agency_code = SHIPINFO.hosp_code LEFT JOIN dbo.xt_employee EMPLOYEE1 ON EMPLOYEE1.code = SHIPINFO.ship_emp LEFT JOIN dbo.yh_cassette_order_info ORDERINFO ON ORDERINFO.order_no = SHIPINFO.order_no LEFT JOIN dbo.xt_employee EMPLOYEE2 ON EMPLOYEE2.code = SHIPINFO.confirm_emp WHERE 1 = 1 AND ORDERINFO.cas_code = 'L' ";//jap
				String sql = "SELECT SHIPINFO.ship_id,SHIPINFO.ship_no,SHIPINFO.hosp_code,SHIPINFO.ship_date,SHIPINFO.ship_emp,SHIPINFO.order_no,SHIPINFO.order_date,SHIPINFO.confirm_flag,SHIPINFO.confirm_emp,SHIPINFO.confirm_date,SHIPINFO.track_no,SHIPINFO.remark,SHIPINFO.machine_type,SHIPINFO.machine_qty, AGENCY.agency_name AS hosp_code_ref, EMPLOYEE1.name AS ship_emp_ref, EMPLOYEE2.name AS confirm_emp_ref, ORDERINFO.order_type AS order_type, ORDERINFO.whether_oem,ORDERINFO.whether_pay FROM dbo.yh_cassette_ship_info SHIPINFO LEFT JOIN dbo.c_agency AGENCY ON AGENCY.agency_code = SHIPINFO.hosp_code LEFT JOIN dbo.xt_employee EMPLOYEE1 ON EMPLOYEE1.code = SHIPINFO.ship_emp LEFT JOIN dbo.yh_cassette_order_info ORDERINFO ON ORDERINFO.order_no = SHIPINFO.order_no LEFT JOIN dbo.xt_employee EMPLOYEE2 ON EMPLOYEE2.code = SHIPINFO.confirm_emp WHERE 1 = 1  ";
				String condition = "";
				if (null != conditions.get("hosp_code") && !"".equals(conditions.get("hosp_code")))
					condition += " AND SHIPINFO.hosp_code = '" + conditions.get("hosp_code") + "'";
				if (null != conditions.get("ship_date_begin") && !"".equals(conditions.get("ship_date_begin")))
					condition += " AND SHIPINFO.ship_date >= '" + conditions.get("ship_date_begin").substring(0, 10) + " 00:00:00'";
				if (null != conditions.get("ship_date_end") && !"".equals(conditions.get("ship_date_end")))
					condition += " AND SHIPINFO.ship_date <= '" + conditions.get("ship_date_end").substring(0, 10) + " 23:59:59'";
				if (null != conditions.get("confirm_flag") && !"".equals(conditions.get("confirm_flag")))
					condition += " AND SHIPINFO.confirm_flag = '" + conditions.get("confirm_flag") + "'";
				String orderby = " ORDER BY  cast(SHIPINFO.ship_id as int) desc";
				
				Query query = session.createSQLQuery(sql + condition + orderby);
				
				List list = query.setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery("SELECT COUNT(SHIPINFO.ship_id) FROM dbo.yh_cassette_ship_info SHIPINFO where 1=1" + condition)
						.uniqueResult().toString())).intValue();
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	// 根据主键获取唯一记录
	public YhCassetteShipInfo getYhCassetteShipInfoByShipid(String shipID)
	{
		return (YhCassetteShipInfo) this.getHibernateTemplate().get(YhCassetteShipInfo.class, shipID);
	}
	
	// 增加药盒发货单
	public boolean saveYhCassetteShipInfo(YhCassetteShipInfo si)
	{
		boolean flag = false;
		log.info("正在保存YhCassetteShipInfo对象...................");
		try
		{
			this.getHibernateTemplate().save(si);
			log.info("保存成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("保存对象YhCassetteShipInfo有异常抛出...................");
			flag = false;
		}
		return flag;
	}
	
	// 修改药盒发货单
	public boolean updateYhCassetteShipInfo(YhCassetteShipInfo si)
	{
		boolean flag = false;
		log.info("正在修改对象YhCassetteShipInfo.........");
		try
		{
			this.getHibernateTemplate().update(si);
			log.info("修改成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			flag = false;
			log.info("修改YhCassetteShipInfo抛出了异常...................");
		}
		return flag;
	}
	
	// 删除药盒发货单
	public boolean delYhCassetteShipInfo(YhCassetteShipInfo si)
	{
		boolean flag = false;
		log.info("正在删除YhCassetteShipInfo....................");
		try
		{
			this.getHibernateTemplate().delete(si);
			log.info("删除成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("删除YhCassetteShipInfo抛出了异常...................");
			flag = false;
		}
		return flag;
	}
	
	// 获取药盒发货单详细
	@SuppressWarnings("unchecked")
	public PageBean getYhCassetteShipDetailListByShipId(final String shipID)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = "SELECT SHIPDETAIL.ship_id,SHIPDETAIL.item_id,SHIPDETAIL.drug_code,SHIPDETAIL.cas_id,SHIPDETAIL.cas_code,SHIPDETAIL.cas_qty,SHIPDETAIL.cas_remark,SHIPDETAIL.order_item_id,SHIPDETAIL.ship_status, CASSETTEINFO.cassette_color AS cas_code_ref, DRUGINFO.drug_goodsname,DRUGINFO.drug_name,DRUGINFO.drug_spec,MANUFACTURE.name AS manufacture,	 ORDERDETAIL.cup,ORDERDETAIL.vane,ORDERDETAIL.slidingholder,ORDERDETAIL.tip,ORDERDETAIL.partition_plate,ORDERDETAIL.rpm,yd.gue_flag FROM dbo.yh_cassette_ship_detail SHIPDETAIL LEFT JOIN dbo.yh_cassette_info CASSETTEINFO ON CASSETTEINFO.cassette_code = SHIPDETAIL.cas_code LEFT JOIN dbo.yh_druginfo DRUGINFO ON DRUGINFO.drug_code = SHIPDETAIL.drug_code LEFT JOIN dbo.yh_manufacture MANUFACTURE ON MANUFACTURE.code = DRUGINFO.manufacture LEFT JOIN dbo.yh_cassette_ship_info SHIPINFO ON SHIPINFO.ship_id = SHIPDETAIL.ship_id LEFT JOIN dbo.yh_cassette_order_info ORDERINFO ON ORDERINFO.order_no = SHIPINFO.order_no LEFT JOIN dbo.yh_cassette_order_detail ORDERDETAIL ON ORDERDETAIL.req_id = ORDERINFO.req_id AND ORDERDETAIL.item_id = SHIPDETAIL.order_item_id left join yh_druginfo yd on ORDERDETAIL.drug_code = yd.drug_code WHERE SHIPDETAIL.ship_id = '"
						+ shipID + "' ORDER BY SHIPDETAIL.ship_status, SHIPDETAIL.cas_spec";
				Query query = session.createSQLQuery(sql);
				
				List list = query.list();
				return new PageBean(0, list);
			}
		});
	}
	
	// 根据发货单ID获得订单药盒详细
	@SuppressWarnings("unchecked")
	public List<Object[]> getYhCassetteOrderDetailListByShipId(final String shipID)
	{
		return (List<Object[]>) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public List<Object[]> doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql2 = "SELECT ORDERDETAIL.req_id,ORDERDETAIL.item_id,ORDERDETAIL.drug_name,ORDERDETAIL.drug_spec,ORDERDETAIL.manuf_name,ORDERDETAIL.case_qty,ORDERDETAIL.fee_type,ORDERDETAIL.drug_code,ORDERDETAIL.cas_result,ORDERDETAIL.ship_status,ORDERDETAIL.cas_code,ORDERDETAIL.vane,ORDERDETAIL.slidingholder,ORDERDETAIL.tip,ORDERDETAIL.partition_plate,ORDERDETAIL.ppheight,ORDERDETAIL.rpm,ORDERDETAIL.cas_id, ORDERINFO.req_id, SHIPINFO.ship_id FROM dbo.yh_cassette_order_detail ORDERDETAIL LEFT JOIN dbo.yh_cassette_order_info ORDERINFO ON ORDERINFO.req_id = ORDERDETAIL.req_id LEFT JOIN dbo.yh_cassette_ship_info SHIPINFO ON SHIPINFO.order_no = ORDERINFO.order_no WHERE SHIPINFO.ship_id = '"
					+ shipID + "' AND ORDERDETAIL.ship_status <> 2 and ORDERDETAIL.cas_result = 4 ORDER BY ORDERDETAIL.cas_result, ORDERDETAIL.item_id";
				String sql1 = "SELECT ORDERDETAIL.req_id,ORDERDETAIL.item_id,ORDERDETAIL.drug_name,ORDERDETAIL.drug_spec,ORDERDETAIL.manuf_name,ORDERDETAIL.case_qty,ORDERDETAIL.fee_type,ORDERDETAIL.drug_code,ORDERDETAIL.cas_result,ORDERDETAIL.ship_status,ORDERDETAIL.cas_code,ORDERDETAIL.vane,ORDERDETAIL.slidingholder,ORDERDETAIL.tip,ORDERDETAIL.partition_plate,ORDERDETAIL.ppheight,ORDERDETAIL.rpm,ORDERDETAIL.cas_id, ORDERINFO.req_id, SHIPINFO.ship_id  FROM dbo.yh_cassette_voucher_detail ycvd  inner join yh_cassette_voucher_info ycvi on ycvi.voucher_id = ycvd.voucher_id inner JOIN dbo.yh_cassette_order_info ORDERINFO ON ycvi.order_no = ORDERINFO.order_no left join yh_cassette_order_detail ORDERDETAIL ON ORDERINFO.req_id = ORDERDETAIL.req_id and ycvd.item_id = ORDERDETAIL.item_id inner JOIN dbo.yh_cassette_ship_info SHIPINFO ON SHIPINFO.order_no = ORDERINFO.order_no  WHERE SHIPINFO.ship_id = '"
					+ shipID + "' AND acct_type like '2_' AND ORDERDETAIL.ship_status <> 2 ORDER BY ORDERDETAIL.cas_result, ORDERDETAIL.item_id";
				Query query1 = session.createSQLQuery(sql1);				
				List<Object[]> list = query1.list();
				Query query2 = session.createSQLQuery(sql2);	
				List<Object[]> list2 = query2.list();
				list.addAll(list2);
				return list;
			}
		});
	}
	
	// 增加药盒发货单详细项
	public boolean saveYhCassetteShipDetail(YhCassetteShipDetail sd)
	{
		boolean flag = false;
		log.info("正在保存YhCassetteShipDetail对象...................");
		try
		{
			this.getHibernateTemplate().save(sd);
			log.info("保存成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("保存对象YhCassetteShipDetail有异常抛出...................");
			flag = false;
		}
		return flag;
	}
	
	// 修改药盒发货单详细项的发货状态
	@SuppressWarnings("unchecked")
	public boolean updateYhCassetteShipDetail(final Map<String, String> params)
	{
		boolean flag = false;
		log.info("正在修改状态YhCassetteShipDetail对象...................");
		try
		{
			this.getHibernateTemplate().execute(new HibernateCallback()
			{
				public Object doInHibernate(Session session) throws HibernateException, SQLException
				{
					String sql = "UPDATE dbo.yh_cassette_ship_detail SET ship_status = '" + params.get("shipstatus") + "', cas_remark = '" + params.get("casremark")
							+ "' WHERE ship_id = '" + params.get("shipid") + "' AND item_id = " + params.get("itemid");
					Query query = session.createSQLQuery(sql);
					
					return query.executeUpdate();
				}
			});
			log.info("保存成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("修改对象状态YhCassetteShipDetail有异常抛出...................");
			flag = false;
		}
		return flag;
	}
	
	// 删除药盒发货单详细项
	public boolean delYhCassetteShipDetail(YhCassetteShipDetail sd)
	{
		boolean flag = false;
		log.info("正在删除YhCassetteShipDetail....................");
		try
		{
			this.getHibernateTemplate().delete(sd);
			log.info("删除成功！");
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
			log.info("删除YhCassetteShipDetail抛出了异常...................");
			flag = false;
		}
		return flag;
	}
	
	// 批量删除药盒发货单详细项
	@SuppressWarnings("unchecked")
	public Integer delYhCassetteShipDetail(final String shipID)
	{
		return (Integer) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public Integer doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = "DELETE FROM dbo.yh_cassette_ship_detail WHERE ship_id = '" + shipID + "'";
				Query query = session.createSQLQuery(sql);
				
				int flag = query.executeUpdate();
				return flag;
			}
		});
	}
	
	// 获取将要发货订单信息列表
	@SuppressWarnings("unchecked")
	public PageBean getOrderSummaryToShipList()
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = "EXEC dbo.yh_CassetteOrderToShipSummary";
				Query query = session.createSQLQuery(sql);
				List list = query.list();
				return new PageBean(0, list);
			}
		});
	}
	
	// 根据医院获取出库单ID列表
	@SuppressWarnings("unchecked")
	public PageBean getVoucherIdListByAgencyId(final String agencyID)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = "SELECT VOUCHERINFO.voucher_id AS code,VOUCHERINFO.voucher_no AS name,ORDERINFO.hosp_code AS py_code, AGENCY.agency_name AS code_ref FROM dbo.yh_cassette_voucher_info VOUCHERINFO LEFT JOIN dbo.yh_cassette_order_info ORDERINFO ON ORDERINFO.order_no = VOUCHERINFO.order_no LEFT JOIN dbo.c_agency AGENCY ON AGENCY.agency_code = ORDERINFO.hosp_code WHERE ORDERINFO.hosp_code = '"
						+ agencyID + "' AND VOUCHERINFO.acct_type LIKE '2%'";
				
				Query query = session.createSQLQuery(sql);
				
				List list = query.list();
				return new PageBean(0, list);
			}
		});
	}
	
	// 执行确认发货单存储过程
	@SuppressWarnings("unchecked")
	public List<Object[]> execProcShipConfirm(final String shipID, final String empcode)
	{
		return (List<Object[]>) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public List<Object[]> doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = "EXEC dbo.yh_CassetteShipConfirm '" + shipID + "','" + empcode + "'";
				Query query = session.createSQLQuery(sql);
				List<Object[]> result = query.list();
				return result;
			}
		});
	}
	
	// 医院发货汇总明细
	@SuppressWarnings("unchecked")
	public PageBean getYhCassetteHospShipLogPage(final int pageSize, final int pageNo, final Map<String, String> conditions)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
//				String sql = "SELECT SHIPDETAIL.cas_code,SHIPDETAIL.cas_id,SHIPDETAIL.cas_qty,SHIPDETAIL.drug_code,SHIPDETAIL.cas_remark,SHIPINFO.ship_date,SHIPINFO.hosp_code,ORDERINFO.order_no,ORDERINFO.order_type,ORDERDETAIL.cup,ORDERDETAIL.vane,ORDERDETAIL.slidingholder,ORDERDETAIL.tip,ORDERDETAIL.partition_plate,ORDERDETAIL.rpm,AGENCY.agency_name AS hosp_code_ref,CASSETTEINFO.cassette_color AS cas_code_ref,DRUGINFO.drug_name AS drug_code_ref_name,DRUGINFO.drug_spec AS drug_code_ref_spec,MANUFACTURE.name AS drug_code_ref_manufacture,ORDERINFO.whether_pay as pay_type FROM xydy.dbo.yh_cassette_ship_detail SHIPDETAIL LEFT JOIN xydy.dbo.yh_cassette_ship_info SHIPINFO ON SHIPINFO.ship_id = SHIPDETAIL.ship_id LEFT JOIN xydy.dbo.yh_cassette_order_info ORDERINFO ON ORDERINFO.order_no = SHIPINFO.order_no LEFT JOIN xydy.dbo.yh_cassette_order_detail ORDERDETAIL ON ORDERDETAIL.cas_id = SHIPDETAIL.cas_id and ORDERDETAIL.item_id = SHIPDETAIL.order_item_id LEFT JOIN xydy.dbo.c_agency AGENCY ON AGENCY.agency_code = SHIPINFO.hosp_code LEFT JOIN xydy.dbo.yh_cassette_info CASSETTEINFO ON CASSETTEINFO.cassette_code = SHIPDETAIL.cas_code LEFT JOIN xydy.dbo.yh_druginfo DRUGINFO ON DRUGINFO.drug_code = SHIPDETAIL.drug_code LEFT JOIN xydy.dbo.yh_manufacture MANUFACTURE ON MANUFACTURE.code = DRUGINFO.manufacture WHERE SHIPDETAIL.ship_status <> '2'";
				String sql = "SELECT SHIPDETAIL.cas_code,SHIPDETAIL.cas_id,SHIPDETAIL.cas_qty,SHIPDETAIL.drug_code,SHIPDETAIL.cas_remark,SHIPINFO.ship_date,SHIPINFO.hosp_code,ORDERINFO.order_no,ORDERINFO.order_type,ORDERDETAIL.cup,ORDERDETAIL.vane,ORDERDETAIL.slidingholder,ORDERDETAIL.tip,ORDERDETAIL.partition_plate,ORDERDETAIL.rpm,AGENCY.agency_name AS hosp_code_ref,CASSETTEINFO.cassette_color AS cas_code_ref,DRUGINFO.drug_name AS drug_code_ref_name,DRUGINFO.drug_spec AS drug_code_ref_spec,MANUFACTURE.name AS drug_code_ref_manufacture,ORDERINFO.whether_pay as pay_type FROM xydy.dbo.yh_cassette_ship_detail SHIPDETAIL LEFT JOIN xydy.dbo.yh_cassette_ship_info SHIPINFO ON SHIPINFO.ship_id = SHIPDETAIL.ship_id LEFT JOIN xydy.dbo.yh_cassette_order_info ORDERINFO ON ORDERINFO.order_no = SHIPINFO.order_no LEFT JOIN xydy.dbo.yh_cassette_order_detail ORDERDETAIL ON ORDERINFO.req_id = ORDERDETAIL.req_id and SHIPDETAIL.order_item_id = ORDERDETAIL.item_id LEFT JOIN xydy.dbo.c_agency AGENCY ON AGENCY.agency_code = SHIPINFO.hosp_code LEFT JOIN xydy.dbo.yh_cassette_info CASSETTEINFO ON CASSETTEINFO.cassette_code = SHIPDETAIL.cas_code LEFT JOIN xydy.dbo.yh_druginfo DRUGINFO ON DRUGINFO.drug_code = SHIPDETAIL.drug_code LEFT JOIN xydy.dbo.yh_manufacture MANUFACTURE ON MANUFACTURE.code = DRUGINFO.manufacture WHERE SHIPINFO.confirm_flag = '1' AND SHIPDETAIL.ship_status <> '2'";
				String condition = "";
				if (null != conditions.get("vane") && !"".equals(conditions.get("vane")))
					condition += " AND ORDERDETAIL.vane like '%" + conditions.get("vane") + "%'";
				if (null != conditions.get("drug_name") && !"".equals(conditions.get("drug_name")))
					condition += " AND DRUGINFO.drug_name like '%" + conditions.get("drug_name") + "%'";
				if (null != conditions.get("hosp_code") && !"".equals(conditions.get("hosp_code")))
					condition += " AND SHIPINFO.hosp_code = '" + conditions.get("hosp_code") + "'";
				if (null != conditions.get("ship_date_begin") && !"".equals(conditions.get("ship_date_begin")))
					condition += " AND SHIPINFO.ship_date >= '" + conditions.get("ship_date_begin").substring(0, 10) + " 00:00:00'";
				if (null != conditions.get("ship_date_end") && !"".equals(conditions.get("ship_date_end")))
					condition += " AND SHIPINFO.ship_date <= '" + conditions.get("ship_date_end").substring(0, 10) + " 23:59:59'";
				if (null != conditions.get("order_type") && !"".equals(conditions.get("order_type")))
					condition += " AND ORDERINFO.order_type = '" + conditions.get("order_type") + "'";
				if (null != conditions.get("cas_code") && !"".equals(conditions.get("cas_code")))
					condition += " AND SHIPDETAIL.cas_code = '" + conditions.get("cas_code") + "'";
				if (null != conditions.get("cas_id") && !"".equals(conditions.get("cas_id")))
					condition += " AND SHIPDETAIL.cas_id = '" + conditions.get("cas_id") + "'";
				if (null != conditions.get("whether_pay") && !"".equals(conditions.get("whether_pay")))
					condition += " AND ORDERINFO.whether_pay = '" + conditions.get("whether_pay") + "'";
				if (null != conditions.get("store_type") && !"".equals(conditions.get("store_type"))){
					if ("2".equals(conditions.get("store_type"))){
						condition += " AND ORDERINFO.contract_code = '" + conditions.get("store_type") + "'";
					}else{
						condition += " AND ORDERINFO.store_type = '" + conditions.get("store_type") + "'";
					}
				}
				String orderby = " ORDER BY SHIPINFO.ship_date desc,SHIPDETAIL.cas_id";
				
				Query query = session.createSQLQuery(sql + condition + orderby);
				
				List list = query.setFirstResult(pageNo).setMaxResults(pageSize).list();
//				int totalProperty = (Long
//						.valueOf(session
//								.createSQLQuery(
//										"SELECT COUNT(*) FROM xydy.dbo.yh_cassette_ship_detail SHIPDETAIL LEFT JOIN xydy.dbo.yh_cassette_ship_info SHIPINFO ON SHIPINFO.ship_id = SHIPDETAIL.ship_id LEFT JOIN xydy.dbo.yh_cassette_order_info ORDERINFO ON ORDERINFO.order_no = SHIPINFO.order_no  LEFT JOIN xydy.dbo.yh_druginfo DRUGINFO ON DRUGINFO.drug_code = SHIPDETAIL.drug_code LEFT JOIN xydy.dbo.yh_cassette_order_detail ORDERDETAIL ON ORDERDETAIL.cas_id = SHIPDETAIL.cas_id   WHERE SHIPDETAIL.ship_status <> '2' "
//												+ condition).uniqueResult().toString())).intValue();
				int totalProperty = (Long
						.valueOf(session
								.createSQLQuery(
										"SELECT COUNT(*) FROM xydy.dbo.yh_cassette_ship_detail SHIPDETAIL LEFT JOIN xydy.dbo.yh_cassette_ship_info SHIPINFO ON SHIPINFO.ship_id = SHIPDETAIL.ship_id LEFT JOIN xydy.dbo.yh_cassette_order_info ORDERINFO ON ORDERINFO.order_no = SHIPINFO.order_no LEFT JOIN xydy.dbo.yh_cassette_order_detail ORDERDETAIL ON ORDERDETAIL.cas_id = SHIPDETAIL.cas_id and ORDERDETAIL.item_id = SHIPDETAIL.order_item_id LEFT JOIN xydy.dbo.c_agency AGENCY ON AGENCY.agency_code = SHIPINFO.hosp_code LEFT JOIN xydy.dbo.yh_cassette_info CASSETTEINFO ON CASSETTEINFO.cassette_code = SHIPDETAIL.cas_code LEFT JOIN xydy.dbo.yh_druginfo DRUGINFO ON DRUGINFO.drug_code = SHIPDETAIL.drug_code LEFT JOIN xydy.dbo.yh_manufacture MANUFACTURE ON MANUFACTURE.code = DRUGINFO.manufacture  WHERE SHIPDETAIL.ship_status <> '2' "
												+ condition).uniqueResult().toString())).intValue();
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	// 医院发货汇总明细导出Excel
	@SuppressWarnings("unchecked")
	public List<Object[]> getYhCassetteHospShipLogForExcel(final Map<String, String> conditions)
	{
		return (List<Object[]>) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public List<Object[]> doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = "SELECT ROW_NUMBER()OVER(ORDER BY SHIPINFO.ship_date)as row_num,SHIPINFO.ship_date,AGENCY.agency_name AS hosp_code_ref,ORDERINFO.order_no,CASE ORDERINFO.order_type WHEN '0' THEN '首批' WHEN '1' THEN '增订' END AS order_type,CASSETTEINFO.cassette_color AS cas_code_ref,SHIPDETAIL.cas_id,SHIPDETAIL.cas_qty,DRUGINFO.drug_name AS drug_code_ref_name,DRUGINFO.drug_spec AS drug_code_ref_spec,MANUFACTURE.name AS drug_code_ref_manufacture,ORDERDETAIL.cup,ORDERDETAIL.vane,ORDERDETAIL.slidingholder,ORDERDETAIL.tip,ORDERDETAIL.partition_plate,ORDERDETAIL.rpm,SHIPDETAIL.cas_remark FROM xydy.dbo.yh_cassette_ship_detail SHIPDETAIL LEFT JOIN xydy.dbo.yh_cassette_ship_info SHIPINFO ON SHIPINFO.ship_id = SHIPDETAIL.ship_id LEFT JOIN xydy.dbo.yh_cassette_order_info ORDERINFO ON ORDERINFO.order_no = SHIPINFO.order_no LEFT JOIN xydy.dbo.yh_cassette_order_detail ORDERDETAIL ON ORDERDETAIL.cas_id = SHIPDETAIL.cas_id and ORDERDETAIL.item_id = SHIPDETAIL.order_item_id LEFT JOIN xydy.dbo.c_agency AGENCY ON AGENCY.agency_code = SHIPINFO.hosp_code LEFT JOIN xydy.dbo.yh_cassette_info CASSETTEINFO ON CASSETTEINFO.cassette_code = SHIPDETAIL.cas_code LEFT JOIN xydy.dbo.yh_druginfo DRUGINFO ON DRUGINFO.drug_code = SHIPDETAIL.drug_code LEFT JOIN xydy.dbo.yh_manufacture MANUFACTURE ON MANUFACTURE.code = DRUGINFO.manufacture WHERE SHIPDETAIL.ship_status <> '2'";
				String condition = "";
				if (null != conditions.get("hosp_code") && !"".equals(conditions.get("hosp_code")))
					condition += " AND SHIPINFO.hosp_code = '" + conditions.get("hosp_code") + "'";
				if (null != conditions.get("ship_date_begin") && !"".equals(conditions.get("ship_date_begin")))
					condition += " AND SHIPINFO.ship_date >= '" + conditions.get("ship_date_begin").substring(0, 10) + " 00:00:00'";
				if (null != conditions.get("ship_date_end") && !"".equals(conditions.get("ship_date_end")))
					condition += " AND SHIPINFO.ship_date <= '" + conditions.get("ship_date_end").substring(0, 10) + " 23:59:59'";
				if (null != conditions.get("order_type") && !"".equals(conditions.get("order_type")))
					condition += " AND ORDERINFO.order_type = '" + conditions.get("order_type") + "'";
				if (null != conditions.get("cas_code") && !"".equals(conditions.get("cas_code")))
					condition += " AND SHIPDETAIL.cas_code = '" + conditions.get("cas_code") + "'";
				if (null != conditions.get("cas_id") && !"".equals(conditions.get("cas_id")))
					condition += " AND SHIPDETAIL.cas_id = '" + conditions.get("cas_id") + "'";
				
				String orderby = " ORDER BY SHIPINFO.ship_date,SHIPDETAIL.cas_id";
				
				Query query = session.createSQLQuery(sql + condition + orderby);
				
				return query.list();
			}
		});
	}
	
	public void saveCasInvoiceNotice(YhCassetteInvoice yci)
	{
		getHibernateTemplate().save(yci);
	}
	
	// 付费药盒明细
	@SuppressWarnings("unchecked")
	public PageBean getFeeCas(final int pageSize, final int pageNo, final Map<String, String> map)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sql = new StringBuilder();
				StringBuilder sqlCnt = new StringBuilder();
				
				StringBuilder sqlTemp = new StringBuilder();
				sqlTemp.append("LEFT JOIN  yh_cassette_order_info b ON a.req_id = b.req_id ");
				sqlTemp.append("LEFT JOIN dbo.c_agency c ON b.hosp_code = c.agency_code ");
				sqlTemp.append("LEFT JOIN dbo.yh_cassette_invoice d ON a.invoice_id = d.invoice_id ");
				sqlTemp.append("LEFT JOIN dbo.fy_remit_claim e ON a.claim_id = e.claim_id ");
				sqlTemp.append("WHERE b.whether_pay='1' ");
				
				sql.append("SELECT a.req_id,a.item_id,b.order_no,c.agency_name,order_date,a.cas_id,a.cas_price,a.drug_goodsname,a.drug_name,a.drug_spec,req_manuf_name,d.invoice_status,e.claim_status,a.invoice_id,a.claim_id,d.invoice_no,e.payer,d.final_user,d.company_name,d.invoice_type,d.company_address,d.tax_number,d.bank,d.bank_account,d.mail_address,d.invoice_account FROM yh_cassette_order_detail a ");
				sql.append(sqlTemp);
				
				sqlCnt.append("SELECT COUNT(*) FROM yh_cassette_order_detail a ");
				sqlCnt.append(sqlTemp);
				
				if (null != map.get("startDate") && !"".equals(map.get("startDate")))
				{
					sql.append(" AND b.order_date >= '" + map.get("startDate") + "' ");
					sqlCnt.append(" AND b.order_date >= '" + map.get("startDate") + "' ");
				}
				if (null != map.get("endDate") && !"".equals(map.get("endDate")))
				{
					sql.append(" AND b.order_date <= '" + map.get("endDate") + "' ");
					sqlCnt.append(" AND b.order_date <= '" + map.get("endDate") + "' ");
				}
				if (null != map.get("hosp_code") && !"".equals(map.get("hosp_code")))
				{
					sql.append(" AND b.hosp_code='" + map.get("hosp_code") + "' ");
					sqlCnt.append(" AND b.hosp_code= '" + map.get("hosp_code") + "' ");
				}
				if (null != map.get("billStatus") && !"".equals(map.get("billStatus")) && !"A".equals(map.get("billStatus")))
				{
					if ("-1".equals(map.get("billStatus")))
					{// 待处理
						sql.append(" AND a.invoice_id is NULL ");
						sqlCnt.append(" AND a.invoice_id is NULL ");
					} else
					{
						sql.append(" AND d.invoice_status= '" + map.get("billStatus") + "' ");
						sqlCnt.append(" AND d.invoice_status= '" + map.get("billStatus") + "' ");
					}
				}
				if (null != map.get("remitStatus") && !"".equals(map.get("remitStatus")) && !"A".equals(map.get("remitStatus")))
				{
					if ("0".equals(map.get("remitStatus")))
					{// 待处理
						sql.append(" AND a.claim_id is NULL ");
						sqlCnt.append(" AND a.claim_id is NULL ");
					} else
					{
						sql.append(" AND e.claim_status= '" + map.get("remitStatus") + "' ");
						sqlCnt.append(" AND e.claim_status= '" + map.get("remitStatus") + "' ");
					}
				}
				sql.append("ORDER BY a.req_id DESC ");
				List<Object[]> list = session.createSQLQuery(sql.toString()).setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery(sqlCnt.toString()).uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
	}
	//付费药盒excle导出信息
	@SuppressWarnings("unchecked")
	public List<Object[]> getFeeYhForExcel(final Map<String, String> map)
	{
		return (List<Object[]>) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public List<Object[]> doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sql = new StringBuilder();
				StringBuilder sqlTemp = new StringBuilder();
				sqlTemp.append("LEFT JOIN  yh_cassette_order_info b ON a.req_id = b.req_id ");
				sqlTemp.append("LEFT JOIN dbo.c_agency c ON b.hosp_code = c.agency_code ");
				sqlTemp.append("LEFT JOIN dbo.yh_cassette_invoice d ON a.invoice_id = d.invoice_id ");
				sqlTemp.append("LEFT JOIN dbo.fy_remit_claim e ON a.claim_id = e.claim_id ");
				sqlTemp.append("WHERE b.whether_pay='1' ");
				
				sql
						.append("SELECT b.order_no,c.agency_name,order_date,a.cas_id,a.cas_price,a.drug_goodsname,a.drug_name,a.drug_spec,req_manuf_name,CASE invoice_status WHEN '0' THEN '已提交' WHEN '1' THEN '已开票' ELSE '待处理' END AS invoice_status, CASE e.claim_status WHEN '0' THEN '已认领' WHEN '1' THEN '已确认' WHEN 'T' THEN '无回款单号' ELSE '待处理' END AS claim_status,e.payer FROM yh_cassette_order_detail a ");
				sql.append(sqlTemp);
				
				if (null != map.get("startDate") && !"".equals(map.get("startDate")))
				{
					sql.append(" AND b.order_date >= '" + map.get("startDate") + "' ");
				}
				if (null != map.get("endDate") && !"".equals(map.get("endDate")))
				{
					sql.append(" AND b.order_date <= '" + map.get("endDate") + "' ");
				}
				if (null != map.get("hosp_code") && !"".equals(map.get("hosp_code")))
				{
					sql.append(" AND b.hosp_code='" + map.get("hosp_code") + "' ");
				}
				if (null != map.get("billStatus") && !"".equals(map.get("billStatus")) && !"A".equals(map.get("billStatus")))
				{
					if ("-1".equals(map.get("billStatus")))
					{// 待处理
						sql.append(" AND a.invoice_id is NULL ");
					} else
					{
						sql.append(" AND d.invoice_status= '" + map.get("billStatus") + "' ");
					}
				}
				if (null != map.get("remitStatus") && !"".equals(map.get("remitStatus")) && !"A".equals(map.get("remitStatus")))
				{
					if ("0".equals(map.get("remitStatus")))
					{// 待处理
						sql.append(" AND a.claim_id is NULL ");
					} else
					{
						sql.append(" AND e.claim_status= '" + map.get("remitStatus") + "' ");
					}
				}
				sql.append("ORDER BY a.req_id DESC ");
				Query query = session.createSQLQuery(sql.toString());
				return query.list();
			}
		});
	}
	// 更新订单明细更新开票信息
	@SuppressWarnings("unchecked")
	public Integer cancleDetailInvoiceId(final Integer invoiceId)
	{
		return (Integer) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public Integer doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = "UPDATE yh_cassette_order_detail SET invoice_id = NULL WHERE invoice_id= " + invoiceId + "";
				Query query = session.createSQLQuery(sql);
				
				int flag = query.executeUpdate();
				return flag;
			}
		});
	}
	// 更新订单明细更新回款撤销
	@SuppressWarnings("unchecked")
	public Integer cancleDetailClaimId(final Integer claimId)
	{
		return (Integer) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public Integer doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = "UPDATE yh_cassette_order_detail SET claim_id = NULL WHERE claim_id= " + claimId + "";
				Query query = session.createSQLQuery(sql);
				
				int flag = query.executeUpdate();
				return flag;
			}
		});
	}
	// 删除开票信息
	@SuppressWarnings("unchecked")
	public Integer delInvoice(final Integer invoiceId)
	{
		return (Integer) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public Integer doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = "DELETE FROM yh_cassette_invoice WHERE invoice_id = " + invoiceId + "";
				Query query = session.createSQLQuery(sql);
				
				int flag = query.executeUpdate();
				return flag;
			}
		});
	}
	//付费药盒excle导出信息
	@SuppressWarnings("unchecked")
	public List<Object[]> getExportExcelShipDetail(final Map<String, String> map)
	{
		return (List<Object[]>) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public List<Object[]> doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sql = new StringBuilder();
				StringBuilder sqlTemp = new StringBuilder();
				sqlTemp.append("left join dbo.yh_dict_code f on a.op_type=f.code ");
				sqlTemp.append("where f.deleted_flag='0' and f.catalog='order' ");
				
				sql
						.append("select a.link_no a_link_no, cast(a.occ_date as DATE) a_occ_date,f.name f_name,sum(a.cas_qty) a_cas_qty,a.cas_code a_cas_code from dbo.yh_cassette_hosp_detail a ");
				sql.append(sqlTemp);
				
				if (null != map.get("startDate") && !"".equals(map.get("startDate")))
				{
					sql.append(" AND a_occ_date >= '" + map.get("startDate") + "' ");
				}
				if (null != map.get("endDate") && !"".equals(map.get("endDate")))
				{
					sql.append(" AND a_occ_date <= '" + map.get("endDate") + "' ");
				}
				if (null != map.get("hosp_code") && !"".equals(map.get("hosp_code")))
				{
					sql.append(" AND a.hosp_code='" + map.get("hosp_code") + "' ");
				}				
				sql.append("group by a.link_no,a.occ_date,f.name,a.cas_code ");
				Query query = session.createSQLQuery(sql.toString());
				return query.list();
			}
		});
	}
	//检查导入零件规格
	@SuppressWarnings("unchecked")
	public Integer getPartSpecCount(final String partspec)
	{
		return (Integer) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public Integer doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = "select count(1) from yh_part_type where part_subtype = '" + partspec + "'";
				int totalProperty = (Long.valueOf(session.createSQLQuery(sql).uniqueResult().toString())).intValue();// 获得总条数
				return totalProperty;
			}
		});
	}
	
	//检查导入零件规格
	@SuppressWarnings("unchecked")
	public Integer getHospCasLimit(final String hospcode)
	{
		return (Integer) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public Integer doInHibernate(Session session) throws HibernateException, SQLException
			{
//				String sql1 = "select isnull(max(convert(decimal(18,2),(send_cas_qty+his_real_cas_qty)*1.0/machine_cas_qty)*100),0) from yh_hosp_atf_cas_info where hosp_code = '" + hospcode + "' and machine_cas_qty > 0";
				String sql1 = "exec yh_GetHospCasLimit '"+hospcode+"'";
				String totalProperty1 = session.createSQLQuery(sql1).uniqueResult().toString();// 获得总条数
				Double temp1 = Double.parseDouble(totalProperty1);
				int result = 0;
				if ((temp1 > 80 && temp1 <= 100))
				{
					result = 1;
				}else if (temp1 > 100){
					result = 2;
				}
				return result;
			}
		});
	}
	//取消检查成品
	@SuppressWarnings("unchecked")
	@Override
	public PageBean cancleCassetteOrderDetail(final String code, final String id)
	{
		
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				sb.append("exec yh_CancleCassetteAcct " + code + ",'" + id + "';");
				List<Object[]> list = session.createSQLQuery(sb.toString()).list();
				return new PageBean(1, list);
			}
		});
		
	}
}
