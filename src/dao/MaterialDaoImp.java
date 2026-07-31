package dao;

import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.List;
import java.util.Map;

import material.InStock;
import material.InStockDetail;
import material.InStockDevice;
import material.InStockQuestion;
import material.Invoice;
import material.PurchaseOrder;
import material.PurchaseOrderDetail;
import material.PurchaseReq;
import material.PurchaseReqDetail;
import material.SaleOrder;
import material.SaleOrderDetail;
import material.ShipPdf;
import material.ShipReq;
import material.ShipReqDetail;
import material.Stock;

import org.apache.commons.lang.StringUtils;
import org.hibernate.HibernateException;
import org.hibernate.Session;
import org.springframework.orm.hibernate3.HibernateCallback;
import org.springframework.orm.hibernate3.support.HibernateDaoSupport;

import util.DateUtil;
import util.PageBean;

public class MaterialDaoImp extends HibernateDaoSupport implements MaterialDao
{
	//------------------------------------------------采购申请单---------------------------------------------------------------
	//采购申请单
	@SuppressWarnings("unchecked")
	public PageBean getPurchaseReqPage(final int pageSize, final int pageNo,final Map<String, String> map)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session)throws HibernateException, SQLException
			{
				StringBuilder sql = new StringBuilder();
				StringBuilder sqlCnt = new StringBuilder();
				
				sql.append("SELECT * FROM dbo.m_purchase_req a  WHERE 1=1 ");
				sqlCnt.append("SELECT COUNT(*) FROM dbo.m_purchase_req a WHERE 1=1 ");
				
				String empCode = map.get("empCode");
				if (StringUtils.isNotEmpty(empCode)&&!"00014".equals(empCode)&& !"00081".equals(empCode)&& !"00077".equals(empCode)&& !"00003".equals(empCode)&& !"00099".equals(empCode)&& !"00076".equals(empCode)&& !"00069".equals(empCode))
				{
					sql.append(" and a.req_emp = '" + empCode + "' ");
					sqlCnt.append(" and a.req_emp = '" + empCode + "' ");
				}
				if (StringUtils.isEmpty(map.get("startDate")))
				{
					sql.append(" and CONVERT(varchar(10) ,req_time, 120) = '"+DateUtil.currentYMDDateStr()+"' ");
					sqlCnt.append(" and CONVERT(varchar(10) ,req_time, 120) = '"+DateUtil.currentYMDDateStr()+"' ");
				}
				if (StringUtils.isNotEmpty(map.get("startDate")))
				{
					sql.append(" and a.req_time >= '" + map.get("startDate") + " 00:00:00' ");
					sqlCnt.append(" and a.req_time >= '" + map.get("startDate") + " 00:00:00' ");
				}
				if (StringUtils.isNotEmpty(map.get("endDate")))
				{
					sql.append(" and a.req_time <= '" + map.get("endDate") + " 23:59:59' ");
					sqlCnt.append(" and a.req_time <= '" + map.get("endDate") + " 23:59:59' ");
				}
				sql.append(" ORDER BY a.req_id DESC ");
				List<Object[]> list = session.createSQLQuery(sql.toString())
						.setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery(sqlCnt.toString())
						.uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
	}
	public PurchaseReq getPurchaseReq(Integer reqId){
		return getHibernateTemplate().get(PurchaseReq.class, reqId);
	}
	public void savePurchaseReq(PurchaseReq pr)
	{
		getHibernateTemplate().save(pr);
	}
	public void updatePurchaseReq(PurchaseReq pr)
	{
		getHibernateTemplate().update(pr);
	}
	@SuppressWarnings("unchecked")
	public boolean delPurchaseReq(final Integer reqId)
	{
		getHibernateTemplate().execute(new HibernateCallback()
		{
		    @Override
		    public Object doInHibernate(Session session)throws HibernateException, SQLException
		    {
		    	return session.createSQLQuery("delete dbo.m_purchase_req where req_id = " + reqId + " ").executeUpdate();
		    }
		});
		return true;
	}
	@SuppressWarnings("unchecked")
	public boolean delPurchaseReqDetailById(final Integer reqId)
	{
		getHibernateTemplate().execute(new HibernateCallback()
		{
		    @Override
		    public Object doInHibernate(Session session)throws HibernateException, SQLException
		    {
		    	return session.createSQLQuery("delete dbo.m_purchase_req_detail where req_id = " + reqId + " ").executeUpdate();
		    }
		});
		return true;
	}
	//采购申请单明细
	@SuppressWarnings("unchecked")
	public List<Object[]> getPurchaseReqDetailByCode(final Integer reqId)
	{
		return (List<Object[]>) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public List<Object[]> doInHibernate(Session session)throws HibernateException, SQLException
			{
				StringBuilder sql = new StringBuilder();
				sql.append("SELECT a.req_id,b.req_no,a.s_id,a.kind,a.name,a.spec,a.amount,a.unit,a.agency_name,b.req_emp_name,b.req_time,b.is_save,b.dept_confirm_flag,b.dept_emp_name,b.business_confirm_flag,b.business_emp_name ");
				sql.append("FROM dbo.m_purchase_req_detail a LEFT JOIN dbo.m_purchase_req b ON a.req_id = b.req_id  WHERE b.req_id = " + reqId);
				return session.createSQLQuery(sql.toString()).list();
			}
		});
		
	}
	@SuppressWarnings("unchecked")
	public List<PurchaseReqDetail> getPurchaseReqDetailByReqId(Integer reqId){
		return getHibernateTemplate().find("from material.PurchaseReqDetail where req_id="+reqId);
	}
	@SuppressWarnings("unchecked")
	public List<PurchaseReqDetail> getPurchaseReqDetailByEmp(final Map<String, String> map){
		return (List<PurchaseReqDetail>) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public List<PurchaseReqDetail> doInHibernate(Session session)throws HibernateException, SQLException
			{
				StringBuilder sql = new StringBuilder();
				
				sql.append("SELECT * FROM m_purchase_req_detail a  WHERE 1=1");
				
				String empCode = map.get("empCode");
				if (StringUtils.isNotEmpty(empCode)&&!"00014".equals(empCode)&& !"00081".equals(empCode)&& !"00077".equals(empCode)&& !"00003".equals(empCode)&& !"00099".equals(empCode)&& !"00076".equals(empCode)&& !"00069".equals(empCode))
				{
					sql.append(" and a.req_emp = '" + empCode + "' ");
				}
				if (StringUtils.isEmpty(map.get("startDate")))
				{
					sql.append(" and CONVERT(varchar(10) ,req_time, 120) = '"+DateUtil.currentYMDDateStr()+"' ");
				}
				if (StringUtils.isNotEmpty(map.get("startDate")))
				{
					sql.append(" and a.req_time >= '" + map.get("startDate") + " 00:00:00' ");
				}
				if (StringUtils.isNotEmpty(map.get("endDate")))
				{
					sql.append(" and a.req_time <= '" + map.get("endDate") + " 23:59:59' ");
				}
				sql.append(" ORDER BY a.req_id DESC ");
				return session.createSQLQuery(sql.toString()).list();
			}
		});
	}
	public PurchaseReqDetail getPurchaseReqDetailById(PurchaseReqDetail purchaseReqDetail){
		return getHibernateTemplate().get(PurchaseReqDetail.class, purchaseReqDetail);
	}
	public void savePurchaseReqDetail(PurchaseReqDetail prc)
	{
		getHibernateTemplate().save(prc);
	}
	public void updatePurchaseReqDetail(PurchaseReqDetail prc)
	{
		getHibernateTemplate().update(prc);
	}
	public void delPurchaseReqDetail(PurchaseReqDetail prc)
	{
		getHibernateTemplate().delete(prc);
	}
	@SuppressWarnings("unchecked")
	public Object createPurchaseOrder(final Integer reqId,final String empCode,final String empName)
	{
		return this.getHibernateTemplate().execute(new HibernateCallback() {
			public Object doInHibernate(Session session)throws HibernateException, SQLException {
				return session.createSQLQuery("exec dbo.m_CreatePurchaseOrder " + reqId + ",'"+ empCode + "','" + empName + "';").executeUpdate();
			}
		});
	}
	//------------------------------------------------采购订单---------------------------------------------------------------
	//采购订单
	@SuppressWarnings("unchecked")
	public PageBean getPurchaseOrderPage(final int pageSize, final int pageNo,final Map<String, String> map)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session)throws HibernateException, SQLException
			{
				StringBuilder sql = new StringBuilder();
				StringBuilder sqlCnt = new StringBuilder();
				
				sql.append("SELECT * FROM dbo.m_purchase_order a  WHERE 1=1 ");
				sqlCnt.append("SELECT COUNT(*) FROM dbo.m_purchase_order a WHERE 1=1 ");
				
				if (null != map.get("startDate") && !"".equals(map.get("startDate")))
				{
					sql.append(" and a.order_time >= '" + map.get("startDate") + "' ");
					sqlCnt.append(" and a.order_time >= '" + map.get("startDate") + "' ");
				}
				if (null != map.get("endDate") && !"".equals(map.get("endDate")))
				{
					sql.append(" and a.order_time <= '" + map.get("endDate") + "' ");
					sqlCnt.append(" and a.order_time <= '" + map.get("endDate") + "' ");
				}
				if (StringUtils.isEmpty(map.get("finishFlag")))
				{
					sql.append(" and a.finish_flag in ('0','1') ");
					sqlCnt.append(" and a.finish_flag in ('0','1') ");
				}
				if (StringUtils.isNotEmpty(map.get("finishFlag")))
				{
					sql.append(" and a.finish_flag= '" + map.get("finishFlag") + "' ");
					sqlCnt.append(" and a.finish_flag= '" + map.get("finishFlag") + "' ");
				}
				sql.append(" ORDER BY a.order_id DESC ");
				List<Object[]> list = session.createSQLQuery(sql.toString())
						.setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery(sqlCnt.toString())
						.uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
	}
	//根据主键查询采购订单
	public PurchaseOrder getPurchaseOrder(Integer orderId){
		return getHibernateTemplate().get(PurchaseOrder.class, orderId);
	}
	@SuppressWarnings("unchecked")
	public List<PurchaseOrder> getPurchaseOrderByReqId(final Integer reqId){
		//根据订单引用采购申请单reqId查询订单
		return (List<PurchaseOrder>) getHibernateTemplate().execute(new HibernateCallback()
		{
		    @Override
		    public List<PurchaseOrder> doInHibernate(Session session)throws HibernateException, SQLException
		    {
		    	return (List<PurchaseOrder>) session.createQuery("from material.PurchaseOrder po where po.req_id=" + reqId + " ").list();
		    }
		});
	}
	//增加采购订单
	public void savePurchaseOrder(PurchaseOrder pr)
	{
		getHibernateTemplate().save(pr);
	}
	//更新采购订单
	public void updatePurchaseOrder(PurchaseOrder pr)
	{
		getHibernateTemplate().update(pr);
	}
	@SuppressWarnings("unchecked")
	public boolean delPurchaseOrder(final Integer orderId)
	{
		getHibernateTemplate().execute(new HibernateCallback()
		{
		    @Override
		    public Object doInHibernate(Session session)throws HibernateException, SQLException
		    {
		    	return session.createSQLQuery("delete dbo.m_purchase_order where order_id = " + orderId + " ").executeUpdate();
		    }
		});
		return true;
	}
	@SuppressWarnings("unchecked")
	public boolean delPurchaseOrderDetailById(final Integer orderId)
	{
		getHibernateTemplate().execute(new HibernateCallback()
		{
		    @Override
		    public Object doInHibernate(Session session)throws HibernateException, SQLException
		    {
		    	return session.createSQLQuery("delete dbo.m_purchase_order_detail where order_id = " + orderId + " ").executeUpdate();
		    }
		});
		return true;
	}
	//采购订单明细
	@SuppressWarnings("unchecked")
	public List<Object[]> getPurchaseOrderDetailByCode(final Integer orderId)
	{
		return (List<Object[]>)getHibernateTemplate().execute(new HibernateCallback()
		{
			public List<Object[]> doInHibernate(Session session)throws HibernateException, SQLException
			{
				List<Object[]> list = session.createSQLQuery("select * from m_purchase_order_detail where order_id = '"+orderId+"'").list();
				return list;
			}
		});
	}
	//根据order_id查询订单明细
	@SuppressWarnings("unchecked")
	public List<PurchaseOrderDetail> getPurchaseOrderDetailByOrderId(Integer orderId){
		return getHibernateTemplate().find("from material.PurchaseOrderDetail where order_id="+orderId);
	}
	//增加采购订单明细
	public void savePurchaseOrderDetail(PurchaseOrderDetail prc)
	{
		getHibernateTemplate().save(prc);
	}
	//更新采购订单明细
	public void updatePurchaseOrderDetail(PurchaseOrderDetail prc)
	{
		getHibernateTemplate().update(prc);
	}
	//删除采购订单明细
	public void delPurchaseOrderDetail(PurchaseOrderDetail prc)
	{
		getHibernateTemplate().delete(prc);
	}
	//------------------------------------------------订单入库---------------------------------------------------------------
	
	//订单入库
	@SuppressWarnings("unchecked")
	public PageBean getInStockPage(final int pageSize, final int pageNo,final Map<String, String> map)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session)throws HibernateException, SQLException
			{
				StringBuilder sql = new StringBuilder();
				StringBuilder sqlCnt = new StringBuilder();
				
				sql.append("SELECT * FROM dbo.m_in_stock a  WHERE 1=1 ");
				sqlCnt.append("SELECT COUNT(*) FROM dbo.m_in_stock a WHERE 1=1 ");
				
				if (null != map.get("startDate") && !"".equals(map.get("startDate")))
				{
					sql.append(" and a.occur_time >= '" + map.get("startDate") + "' ");
					sqlCnt.append(" and a.occur_time >= '" + map.get("startDate") + "' ");
				}
				if (null != map.get("endDate") && !"".equals(map.get("endDate")))
				{
					sql.append(" and a.occur_time <= '" + map.get("endDate") + "' ");
					sqlCnt.append(" and a.occur_time <= '" + map.get("endDate") + "' ");
				}
				if (null != map.get("empCode") && !"".equals(map.get("empCode")))
				{
					sql.append(" and a.in_emp = '" + map.get("empCode") + "' ");
					sqlCnt.append(" and a.in_emp = '" + map.get("empCode") + "' ");
				}
				if (null != map.get("isSave") && !"".equals(map.get("isSave")))
				{
					sql.append(" and a.is_save = '" + map.get("isSave") + "' ");
					sqlCnt.append(" and a.is_save = '" + map.get("isSave") + "' ");
				}
				sql.append(" ORDER BY a.in_id DESC ");
				List<Object[]> list = session.createSQLQuery(sql.toString())
						.setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery(sqlCnt.toString())
						.uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
	}
	public InStock getInStock(Integer inId){
		return getHibernateTemplate().get(InStock.class, inId);
	}
	//增加订单入库
	public void saveInStock(InStock pr)
	{
		getHibernateTemplate().save(pr);
	}
	//更新订单入库
	public void updateInStock(InStock pr)
	{
		getHibernateTemplate().update(pr);
	}
	@SuppressWarnings("unchecked")
	public Object confirmInStock(final Integer inId,final String empCode,final String empName)
	{
		return this.getHibernateTemplate().execute(new HibernateCallback() {
			public Object doInHibernate(Session session)throws HibernateException, SQLException {
				return session.createSQLQuery("exec dbo.m_ConfirmInStock " + inId + ",'"+ empCode + "','" + empName + "';").executeUpdate();
			}
		});
	}
	@SuppressWarnings("unchecked")
	public boolean delInStock(final Integer inId)
	{
		getHibernateTemplate().execute(new HibernateCallback()
		{
		    @Override
		    public Object doInHibernate(Session session)throws HibernateException, SQLException
		    {
		    	return session.createSQLQuery("delete dbo.m_in_stock where in_id = " + inId + " ").executeUpdate();
		    }
		});
		return true;
	}
	@SuppressWarnings("unchecked")
	public boolean delInStockDetailById(final Integer inId)
	{
		getHibernateTemplate().execute(new HibernateCallback()
		{
		    @Override
		    public Object doInHibernate(Session session)throws HibernateException, SQLException
		    {
		    	return session.createSQLQuery("delete dbo.m_in_stock_detail where in_id = " + inId + " ").executeUpdate();
		    }
		});
		return true;
	}
	@SuppressWarnings("unchecked")
	public boolean delInStockQuestionById(final Integer inId)
	{
		getHibernateTemplate().execute(new HibernateCallback()
		{
		    @Override
		    public Object doInHibernate(Session session)throws HibernateException, SQLException
		    {
		    	return session.createSQLQuery("delete dbo.m_in_stock_question where in_id = " + inId + " ").executeUpdate();
		    }
		});
		return true;
	}
	@SuppressWarnings("unchecked")
	public boolean delInStockDeviceById(final Integer inId){
		getHibernateTemplate().execute(new HibernateCallback()
		{
		    @Override
		    public Object doInHibernate(Session session)throws HibernateException, SQLException
		    {
		    	return session.createSQLQuery("delete dbo.m_in_stock_device where in_id = " + inId + " ").executeUpdate();
		    }
		});
		return true;
	}
	//订单入库明细
	@SuppressWarnings("unchecked")
	public List<Object[]> getInStockDetailByCode(final Integer inId)
	{
		return (List<Object[]>)getHibernateTemplate().execute(new HibernateCallback()
		{
			public List<Object[]> doInHibernate(Session session)throws HibernateException, SQLException
			{
				StringBuilder sql = new StringBuilder();
				sql.append("SELECT a.in_id,b.in_no,a.s_id,a.kind,a.name,a.spec,a.order_amount,a.in_amount,a.remain_amount,a.unit,a.lot_no,a.exp_date,a.invoice_no,a.stock,a.memo,");
				sql.append(" b.in_no,b.agency_name,b.occur_time,b.is_save,b.in_emp_name");
				sql.append(" FROM dbo.m_in_stock_detail a LEFT JOIN dbo.m_in_stock  b ON a.in_id = b.in_id");
				List<Object[]> list = session.createSQLQuery(sql.toString()+" where b.in_id = "+inId+" ").list();
				return list;
			}
		});
	}
	//根据in_id查询订单明细
	@SuppressWarnings("unchecked")
	public List<InStockDetail> getInStockDetailDetailByInId(Integer inId){
		return getHibernateTemplate().find("from material.InStockDetail where in_id="+inId);
	}
	public InStockDetail getInStockDetailDetailByInId(InStockDetail isd){
		return getHibernateTemplate().get(InStockDetail.class, isd);
	}
	//增加订单入库明细
	public void saveInStockDetail(InStockDetail prc)
	{
		getHibernateTemplate().save(prc);
	}
	//更新入库明细
	public void updateInStockDetail(InStockDetail prc)
	{
		getHibernateTemplate().update(prc);
	}
	//删除入库明细
	public void delInStockDetail(InStockDetail prc)
	{
		getHibernateTemplate().delete(prc);
	}
	//订单问题记录
	@SuppressWarnings("unchecked")
	public List<Object[]> getInStockQuestionByCode(final Integer inId)
	{
		return (List<Object[]>)getHibernateTemplate().execute(new HibernateCallback()
		{
			public List<Object[]> doInHibernate(Session session)throws HibernateException, SQLException
			{
				List<Object[]> list = session.createSQLQuery("select * from m_in_stock_question where in_id = '"+inId+"'").list();
				return list;
			}
		});
	}
	public void saveInStockQuestion(InStockQuestion prc)
	{
		getHibernateTemplate().save(prc);
	}
	public void updateInStockQuestion(InStockQuestion prc)
	{
		getHibernateTemplate().update(prc);
	}
	public void delInStockQuestion(InStockQuestion prc)
	{
		getHibernateTemplate().delete(prc);
	}
	@SuppressWarnings("unchecked")
	public List<Object[]> getInStockDeviceByCode(final Integer inId,final Integer sId)
	{
		return (List<Object[]>)getHibernateTemplate().execute(new HibernateCallback()
		{
			public List<Object[]> doInHibernate(Session session)throws HibernateException, SQLException
			{
				List<Object[]> list = session.createSQLQuery("select * from m_in_stock_device where in_id = "+inId+" and s_id="+sId+" ").list();
				return list;
			}
		});
	}
	//增加订单入库明细
	public void saveInStockDevice(InStockDevice isd)
	{
		getHibernateTemplate().save(isd);
	}
	//更新入库明细
	public void updateInStockDevice(InStockDevice isd)
	{
		getHibernateTemplate().update(isd);
	}
	//删除订单入库明细
	public void delInStockDevice(InStockDevice isd)
	{
		getHibernateTemplate().delete(isd);
	}
//------------------------------------------------销售订单---------------------------------------------------------------
	//销售订单
	@SuppressWarnings("unchecked")
	public PageBean getSaleOrderPage(final int pageSize, final int pageNo,final Map<String, String> map)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session)throws HibernateException, SQLException
			{
				StringBuilder sql = new StringBuilder();
				StringBuilder sqlCnt = new StringBuilder();
				
				sql.append("SELECT * FROM dbo.m_sale_order a  WHERE 1=1 ");
				sqlCnt.append("SELECT COUNT(*) FROM dbo.m_sale_order a WHERE 1=1 ");
				
				if (StringUtils.isNotEmpty(map.get("startDate")))
				{
					sql.append(" and a.order_time >= '" + map.get("startDate") + "' ");
					sqlCnt.append(" and a.order_time >= '" + map.get("startDate") + "' ");
				}
				if (StringUtils.isNotEmpty(map.get("endDate")))
				{
					sql.append(" and a.order_time <= '" + map.get("endDate") + "' ");
					sqlCnt.append(" and a.order_time <= '" + map.get("endDate") + "' ");
				}
				if (StringUtils.isNotEmpty(map.get("agencyCode")))
				{
					sql.append(" and a.agency_code= '" + map.get("agencyCode") + "' ");
					sqlCnt.append(" and a.agency_code= '" + map.get("agencyCode") + "' ");
				}
				if (StringUtils.isNotEmpty(map.get("agencyName")))
				{
					sql.append(" and a.agency_name like '%" + map.get("agencyName") + "%' ");
					sqlCnt.append(" and a.agency_name like '%" + map.get("agencyName") + "%' ");
				}
				if ("false".equals(map.get("finishFlag")))
				{
					sql.append(" and a.finish_flag in ('0','1') ");
					sqlCnt.append(" and a.finish_flag in ('0','1') ");
				}
				if (StringUtils.isNotEmpty(map.get("empCode")))
				{
					sql.append(" AND a.order_emp= '" + map.get("empCode") + "' ");
					sqlCnt.append(" AND a.order_emp= '" + map.get("empCode") + "' ");
				}
				if(StringUtils.isNotEmpty(map.get("invoiceStatus")))
				{
					sql.append(" AND a.invoice_status ='" + map.get("invoiceStatus") + "' ");
					sqlCnt.append(" AND a.invoice_status ='" + map.get("invoiceStatus") + "' ");
				}
				if(StringUtils.isNotEmpty(map.get("isSave")))
				{
					if ("true".equals(map.get("isSave")))//引用订单的时候查询条件
					{
						sql.append(" AND a.is_save in ('1','2') ");
						sqlCnt.append(" AND a.is_save in ('1','2') ");
					}else{
						sql.append(" AND a.is_save ='" + map.get("isSave") + "' ");
						sqlCnt.append(" AND a.is_save ='" + map.get("isSave") + "' ");
					}
				}
				if(StringUtils.isNotEmpty(map.get("invoiceFlag")))
				{
					if ("1".equals(map.get("invoiceFlag")))//发票管理未完成
					{
						sql.append(" AND a.remain_money > 0.00 ");
						sqlCnt.append(" AND a.remain_money > 0.00 ");
					}
					if ("2".equals(map.get("invoiceFlag")))//发票管理已经完成
					{
						sql.append(" AND a.remain_money = 0.00 ");
						sqlCnt.append(" AND a.remain_money = 0.00 ");
					}
				}
				if(StringUtils.isNotEmpty(map.get("remitFlag")))
				{
					if ("1".equals(map.get("remitFlag")))
					{
						sql.append(" AND a.un_remit_money > 0.00 ");//回款未结束
						sqlCnt.append(" AND a.un_remit_money > 0.00 ");
					}
					if ("2".equals(map.get("remitFlag")))
					{
						sql.append(" AND a.un_remit_money = 0.00 ");
						sqlCnt.append(" AND a.un_remit_money = 0.00 ");
					}
				}
				sql.append(" ORDER BY a.sorder_id DESC ");
				List<Object[]> list = session.createSQLQuery(sql.toString())
						.setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery(sqlCnt.toString())
						.uniqueResult().toString())).intValue();
				return new PageBean(totalProperty, list);
			}
		});
	}
	public SaleOrder getSaleOrder(Integer sorderId){
		return getHibernateTemplate().get(SaleOrder.class, sorderId);
	}
	//增加销售订单
	public void saveSaleOrder(SaleOrder pr)
	{
		getHibernateTemplate().save(pr);
	}
	//更新销售订单
	public void updateSaleOrder(SaleOrder pr)
	{
		getHibernateTemplate().update(pr);
	}
	@SuppressWarnings("unchecked")
	public boolean delSaleOrder(final Integer sorderId)
	{
		getHibernateTemplate().execute(new HibernateCallback()
		{
		    @Override
		    public Object doInHibernate(Session session)throws HibernateException, SQLException
		    {
		    	return session.createSQLQuery("delete dbo.m_sale_order where sorder_id = " + sorderId + " ").executeUpdate();
		    }
		});
		return true;
	}
	@SuppressWarnings("unchecked")
	public boolean delSaleOrderDetailById(final Integer sorderId)
	{
		getHibernateTemplate().execute(new HibernateCallback()
		{
		    @Override
		    public Object doInHibernate(Session session)throws HibernateException, SQLException
		    {
		    	return session.createSQLQuery("delete dbo.m_sale_order_detail where sorder_id = " + sorderId + " ").executeUpdate();
		    }
		});
		return true;
	}
	//销售订单明细
	@SuppressWarnings("unchecked")
	public List<Object[]> getSaleOrderDetailByCode(final Integer sorderId,final String isSave)
	{
		return (List<Object[]>)getHibernateTemplate().execute(new HibernateCallback()
		{
			public List<Object[]> doInHibernate(Session session)throws HibernateException, SQLException
			{
				StringBuilder sql = new StringBuilder();
				sql.append("SELECT b.sorder_id,b.sorder_no,b.agency_code,b.agency_name,b.final_agency,b.address,b.relationship,b.tel," +
						   " b.order_emp,b.order_emp_name,b.order_time,b.is_save," +
						   " b.finish_flag,b.total_money,b.remain_money,b.remit_id,b.remit_money,b.un_remit_money,b.remit_memo," +
						   " b.bill_type,b.bill_type_name,b.invoice_status,b.invoice_name,b.invoice_info,b.invoice_money,b.content_detail,b.memo,");
				sql.append(" a.s_id,a.kind,a.name,a.alias,a.spec,a.amount,a.remain_amount,a.unit,a.price,a.money,a.order_time");
				sql.append(" FROM dbo.m_sale_order_detail a LEFT JOIN dbo.m_sale_order b ON a.sorder_id = b.sorder_id");
				sql.append(" where b.sorder_id = "+sorderId+"");
				if (StringUtils.isEmpty(isSave))
				{
					sql.append(" AND b.is_save='"+isSave+"' ");
				}
				List<Object[]> list = session.createSQLQuery(sql.toString()).list();
				return list;
			}
		});
	}
	public SaleOrderDetail getSaleOrderDetailBySorderId(SaleOrderDetail sod){
		return getHibernateTemplate().get(SaleOrderDetail.class, sod);
	}
	@SuppressWarnings("unchecked")
	public List<SaleOrderDetail> getSaleOrderDetailBySorderId(Integer sorderId){
		return getHibernateTemplate().find("from material.SaleOrderDetail where sorder_id="+sorderId);
	}
	//增加销售订单明细
	public void saveSaleOrderDetail(SaleOrderDetail sod)
	{
		getHibernateTemplate().save(sod);
	}
	//更新销售订单明细
	public void updateSaleOrderDetail(SaleOrderDetail sod)
	{
		getHibernateTemplate().update(sod);
	}
	//删除销售订单明细
	public void delSaleOrderDetail(SaleOrderDetail sod)
	{
		getHibernateTemplate().delete(sod);
	}
	@SuppressWarnings("unchecked")
	public Object createShipReq(final Integer reqId,final String empCode,final String empName)
	{
		return this.getHibernateTemplate().execute(new HibernateCallback() {
			public Object doInHibernate(Session session)throws HibernateException, SQLException {
				return session.createSQLQuery("exec dbo.m_CreateShipReq " + reqId + ",'"+ empCode + "','" + empName + "';").executeUpdate();
			}
		});
	}
	@SuppressWarnings("unchecked")
	public BigDecimal getPrice(final String agencyCode,final Integer sId)
	{
		return this.getHibernateTemplate().execute(new HibernateCallback() {
			public BigDecimal doInHibernate(Session session)throws HibernateException, SQLException {
				return (BigDecimal)session.createSQLQuery("SELECT TOP 1 b.price FROM dbo.m_sale_order a LEFT JOIN dbo.m_sale_order_detail b ON a.sorder_id=b.sorder_id WHERE a.agency_code='"+agencyCode+"' AND b.s_id="+sId+" AND is_save='2' AND price<>0.00 ORDER BY a.sorder_id DESC").uniqueResult();
			}
		});
	}
	@SuppressWarnings("unchecked")
	public List<Invoice> getInvoiceBySorderId(Integer sorderId){
		return getHibernateTemplate().find("from material.Invoice where sorder_id="+sorderId);
	}
	public Invoice getInvoiceBySorderId(Invoice invoice){
		return getHibernateTemplate().get(Invoice.class, invoice);
	}
	public void saveInvoice(Invoice invoice)
	{
		getHibernateTemplate().save(invoice);
	}
	public void updateInvoice(Invoice invoice)
	{
		getHibernateTemplate().update(invoice);
	}
	public void delInvoice(Invoice invoice)
	{
		getHibernateTemplate().delete(invoice);
	}
	@SuppressWarnings("unchecked")
	public List<Object[]> getShipPdfByCode(final Integer shipId)
	{
		return (List<Object[]>)getHibernateTemplate().execute(new HibernateCallback()
		{
			public List<Object[]> doInHibernate(Session session)throws HibernateException, SQLException
			{
				StringBuilder sql = new StringBuilder();
				sql.append("SELECT * FROM dbo.m_ship_pdf ");
				List<Object[]> list = session.createSQLQuery(sql.toString()+" where ship_id = "+shipId+"").list();
				return list;
			}
		});
	}
	@SuppressWarnings("unchecked")
	public List<ShipPdf> getShipPdfByShipId(Integer shipId){
		return getHibernateTemplate().find("from material.ShipPdf where ship_id="+shipId);
	}
	public ShipPdf getShipPdfByShipId(ShipPdf pdf){
		return getHibernateTemplate().get(ShipPdf.class, pdf);
	}
	public void saveShipPdf(ShipPdf pdf)
	{
		getHibernateTemplate().save(pdf);
	}
	public void delShipPdf(ShipPdf pdf)
	{
		getHibernateTemplate().delete(pdf);
	}
	@SuppressWarnings("unchecked")
	public boolean delShipPdfByShipId(final Integer shipId)
	{
		getHibernateTemplate().execute(new HibernateCallback()
		{
		    @Override
		    public Object doInHibernate(Session session)throws HibernateException, SQLException
		    {
		    	return session.createSQLQuery("delete dbo.m_ship_pdf where ship_id = " + shipId + " ").executeUpdate();
		    }
		});
		return true;
	}
	@SuppressWarnings("unchecked")
	public List<Object[]> getInvoiceByCode(final Integer sorderId)
	{
		return (List<Object[]>)getHibernateTemplate().execute(new HibernateCallback()
		{
			public List<Object[]> doInHibernate(Session session)throws HibernateException, SQLException
			{
				StringBuilder sql = new StringBuilder();
				sql.append("SELECT * FROM dbo.m_invoice ");
				List<Object[]> list = session.createSQLQuery(sql.toString()+" where sorder_id = "+sorderId+"").list();
				return list;
			}
		});
	}
	//------------------------------------------------发货申请---------------------------------------------------------------
	@SuppressWarnings("unchecked")
	public PageBean getShipReqPage(final int pageSize, final int pageNo,final Map<String, String> map)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session)throws HibernateException, SQLException
			{
				StringBuilder sql = new StringBuilder();
				StringBuilder sqlCnt = new StringBuilder();
				
				sql.append("SELECT * FROM dbo.m_ship_req a  WHERE 1=1 ");
				sqlCnt.append("SELECT COUNT(*) FROM dbo.m_ship_req a WHERE 1=1 ");
				
				if (StringUtils.isNotEmpty(map.get("startDate")))
				{
					sql.append(" and a.occur_time >= '" + map.get("startDate") + "' ");
					sqlCnt.append(" and a.occur_time >= '" + map.get("startDate") + "' ");
				}
				if (StringUtils.isNotEmpty(map.get("endDate")))
				{
					sql.append(" and a.occur_time <= '" + map.get("endDate") + "' ");
					sqlCnt.append(" and a.occur_time <= '" + map.get("endDate") + "' ");
				}
				if (StringUtils.isNotEmpty(map.get("agencyCode")))
				{
					sql.append(" and a.agency_code= '" + map.get("agencyCode") + "' ");
					sqlCnt.append(" and a.agency_code= '" + map.get("agencyCode") + "' ");
				}
				if (StringUtils.isNotEmpty(map.get("agencyName")))
				{
					sql.append(" and a.agency_name like '%" + map.get("agencyName") + "%' ");
					sqlCnt.append(" and a.agency_name like '%" + map.get("agencyName") + "%' ");
				}
				if(StringUtils.isNotEmpty(map.get("isSave"))&&!"ALL".equals(map.get("isSave")))
				{
					sql.append(" AND is_save='" + map.get("isSave") + "' ");
					sqlCnt.append(" AND is_save='" + map.get("isSave") + "' ");
				}
				if(StringUtils.isNotEmpty(map.get("invoiceStatus"))&&!map.get("invoiceStatus").equals("2"))
				{
					sql.append(" AND invoice_status='" + map.get("invoiceStatus") + "' ");
					sqlCnt.append(" AND invoice_status='" + map.get("invoiceStatus") + "' ");
				}
				sql.append(" ORDER BY a.ship_id DESC ");
				List<Object[]> list = session.createSQLQuery(sql.toString())
						.setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery(sqlCnt.toString())
						.uniqueResult().toString())).intValue();// 获得总条数
				return new PageBean(totalProperty, list);
			}
		});
	}
	public ShipReq getShipReq(Integer shipId){
		return getHibernateTemplate().get(ShipReq.class, shipId);
	}
	public ShipReq getShipReqBySorderId(final Integer sorderId){
		return this.getHibernateTemplate().execute(new HibernateCallback<ShipReq>()
				{
					public ShipReq doInHibernate(Session session) throws HibernateException, SQLException
					{
						String sb = "from material.ShipReq where sorder_id="+sorderId;
						return (ShipReq) session.createQuery(sb).uniqueResult();
					}
					
				});
	}
	public void saveShipReq(ShipReq sr)
	{
		getHibernateTemplate().save(sr);
	}
	public void updateShipReq(ShipReq sr)
	{
		getHibernateTemplate().update(sr);
	}
	@SuppressWarnings("unchecked")
	public Object createOutStock(final Integer shipId,final String empCode,final String empName){
		return this.getHibernateTemplate().execute(new HibernateCallback() {
			public Object doInHibernate(Session session)throws HibernateException, SQLException {
				return session.createSQLQuery("exec dbo.m_CreateOutStock " + shipId + ",'"+ empCode + "','" + empName + "';").executeUpdate();
			}
		});
	}
	@SuppressWarnings("unchecked")
	public boolean delShipReq(final Integer shipId)
	{
		getHibernateTemplate().execute(new HibernateCallback()
		{
		    @Override
		    public Object doInHibernate(Session session)throws HibernateException, SQLException
		    {
		    	return session.createSQLQuery("delete dbo.m_ship_req where ship_id = " + shipId + " ").executeUpdate();
		    }
		});
		return true;
	}
	@SuppressWarnings("unchecked")
	public boolean delShipReqDetailById(final Integer shipId)
	{
		getHibernateTemplate().execute(new HibernateCallback()
		{
		    @Override
		    public Object doInHibernate(Session session)throws HibernateException, SQLException
		    {
		    	return session.createSQLQuery("delete dbo.m_ship_req_detail where ship_id = " + shipId + " ").executeUpdate();
		    }
		});
		return true;
	}
	//发货申请明细
	@SuppressWarnings("unchecked")
	public List<Object[]> getShipReqDetailByCode(final Integer shipId)
	{
		return (List<Object[]>)getHibernateTemplate().execute(new HibernateCallback()
		{
			public List<Object[]> doInHibernate(Session session)throws HibernateException, SQLException
			{
				StringBuilder sql = new StringBuilder();
				sql.append("SELECT b.ship_id,b.ship_no,b.agency_code,b.agency_name,b.final_agency,b.address,b.relationship,b.tel," +
						   " b.ship_emp,b.ship_emp_name,b.occur_time,b.ship_time,b.is_save,b.total_money," +
						   " b.attachment,b.receipt_file,b.sorder_id,b.feed_back,b.feed_flag,b.express_flag,b.message_content,b.memo,");
				sql.append(" a.s_id,a.kind,a.name,a.alias,a.spec,a.lot_no,a.order_amount,a.amount,a.unit,a.price,a.money,a.ship_time");
				sql.append(" FROM dbo.m_ship_req_detail a LEFT JOIN dbo.m_ship_req b ON a.ship_id = b.ship_id");
				List<Object[]> list = session.createSQLQuery(sql.toString()+" where b.ship_id = "+shipId+"").list();
				return list;
			}
		});
	}
	@SuppressWarnings("unchecked")
	public List<ShipReqDetail> getShipReqDetailByShipId(Integer shipId){
		return getHibernateTemplate().find("from material.ShipReqDetail where ship_id="+shipId);
	}
	public ShipReqDetail getShipReqDetailByShipId(ShipReqDetail srd){
		return getHibernateTemplate().get(ShipReqDetail.class, srd);
	}
	public void saveShipReqDetail(ShipReqDetail srd)
	{
		getHibernateTemplate().save(srd);
	}
	public void updateShipReqDetail(ShipReqDetail srd)
	{
		getHibernateTemplate().update(srd);
	}
	public void delShipReqDetail(ShipReqDetail srd)
	{
		getHibernateTemplate().delete(srd);
	}
	//------------------------------------------------库存管理---------------------------------------------------------------
	@SuppressWarnings("unchecked")
	public PageBean getStockPage(final int pageSize, final int pageNo,final Map<String, String> map)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session)throws HibernateException, SQLException
			{
				StringBuilder sql = new StringBuilder();
				StringBuilder sqlCnt = new StringBuilder();
				
				sql.append("SELECT * FROM dbo.m_stock a  WHERE 1=1 ");
				sqlCnt.append("SELECT COUNT(*) FROM dbo.m_stock a WHERE 1=1 ");
				sql.append(" ORDER BY a.kind DESC ");
				List<Object[]> list = session.createSQLQuery(sql.toString())
						.setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery(sqlCnt.toString())
						.uniqueResult().toString())).intValue();
				return new PageBean(totalProperty, list);
			}
		});
	}
	public Stock getStockById(Integer sId){
		return getHibernateTemplate().get(Stock.class, sId);
	}
	public void saveStock(Stock stock)
	{
		getHibernateTemplate().save(stock);
	}
	public void updateStock(Stock stock)
	{
		getHibernateTemplate().update(stock);
	}
	@SuppressWarnings("unchecked")
	public boolean delStock(final Integer sId)
	{
		getHibernateTemplate().execute(new HibernateCallback()
		{
		    @Override
		    public Object doInHibernate(Session session)throws HibernateException, SQLException
		    {
		    	return session.createSQLQuery("delete dbo.m_stock where s_id = " + sId + " ").executeUpdate();
		    }
		});
		return true;
	}

}