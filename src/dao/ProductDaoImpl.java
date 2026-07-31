package dao;

import java.sql.SQLException;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;
import java.util.Map;

import org.codehaus.jackson.annotate.JsonIgnoreProperties;
import org.hibernate.HibernateException;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.springframework.orm.hibernate3.HibernateCallback;
import org.springframework.orm.hibernate3.support.HibernateDaoSupport;

import product.CPBom;
import product.CPDeviceOrder;
import product.CPDeviceOrderDetail;
import product.CPPart;
import product.CPPartSupplier;
import product.CPStockVoucher;
import product.CPStockVoucherDetail;
import product.CPSupplier;
import util.PageBean;

import product.CPPurchaseApply;
import product.CPPurchaseApplyDetail;
import net.sf.json.JSONArray;
import java.math.BigDecimal;
import java.util.ArrayList;
@JsonIgnoreProperties(ignoreUnknown = true)
public class ProductDaoImpl extends HibernateDaoSupport implements ProductDao {

	// ==================== 查询零件列表（分页） ====================
	@SuppressWarnings("unchecked")
	public PageBean getCPPartList(final int pageSize, final int pageNo) {
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback() {
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException {
				List<Object[]> list = session.createSQLQuery("SELECT * FROM zd_cp_part")
						.setFirstResult(pageNo)
						.setMaxResults(pageSize)
						.list();
				
				int totalProperty = (Long.valueOf(session.createSQLQuery("SELECT COUNT(*) FROM zd_cp_part")
						.uniqueResult()
						.toString())).intValue();
				
				return new PageBean(totalProperty, list);
			}
		});
	}

	@Override
	public void saveOrUpdateCPPart(CPPart entity) {
	    Date now = new Date();

	    if (entity.getPart_id() == null || entity.getPart_id() <= 0) {
	        // 新增：设置创建时间、更新时间
	        entity.setCreate_time(now);
	        entity.setUpdate_time(now);
	        if (entity.getStatus() == null) {
	            entity.setStatus(0);
	        }
	        this.getHibernateTemplate().save(entity);
	    } else {
	        // ==================== 重点：修改时 先从数据库查询旧数据 ====================
	        CPPart old = this.getHibernateTemplate().get(CPPart.class, entity.getPart_id());
	        
	        // 强制保留原来的创建时间
	        entity.setCreate_time(old.getCreate_time());
	        
	        // 只更新更新时间
	        entity.setUpdate_time(now);
	        
	        this.getHibernateTemplate().update(entity);
	    }
	}

	// ==================== 删除零件 ====================
	@Override
	public void delCPPartById(Integer partId) {
		CPPart part = this.getHibernateTemplate().get(CPPart.class, partId);
		if (part != null) {
			this.getHibernateTemplate().delete(part);
		}
	}
	
	// ==================== 零件列表（完全按你的格式） ====================
	@SuppressWarnings("unchecked")
	public PageBean getCPPartList(final int pageSize, final int pageNo, final Map<String, String> map)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				StringBuilder sb1 = new StringBuilder();
				
				// 查询SQL
				sb.append("SELECT * FROM zd_cp_part a where 1=1 ");
				
				// 统计总数SQL
				sb1.append("select COUNT(*) from zd_cp_part a where 1=1 ");
				
				// 零件图号 模糊查询
				if (null != map.get("part_code") && !"".equals(map.get("part_code")))
				{
					sb.append(" and a.part_code like '%" + map.get("part_code") + "%' ");
					sb1.append(" and a.part_code like '%" + map.get("part_code") + "%' ");
				}
				
				// 零件名称 模糊查询
				if (null != map.get("part_name") && !"".equals(map.get("part_name")))
				{
					sb.append(" and a.part_name like '%" + map.get("part_name") + "%' ");
					sb1.append(" and a.part_name like '%" + map.get("part_name") + "%' ");
				}
				
				// 排序
				sb.append(" order by a.part_id asc  ");
				
				// 分页查询
				List<Object[]> list = session.createSQLQuery(sb.toString())
						.setFirstResult(pageNo)
						.setMaxResults(pageSize)
						.list();
				
				// 总条数
				int totalProperty = (Long.valueOf(session.createSQLQuery(sb1.toString())
						.uniqueResult()
						.toString())).intValue();
				
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	// ==================== 查询BOM列表（分页） ====================
	@SuppressWarnings("unchecked")
	public PageBean getCPBomList(final int pageSize, final int pageNo) {
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback() {
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException {
				List<Object[]> list = session.createSQLQuery("SELECT * FROM cp_bom")
						.setFirstResult(pageNo)
						.setMaxResults(pageSize)
						.list();
				
				int totalProperty = (Long.valueOf(session.createSQLQuery("SELECT COUNT(*) FROM cp_bom")
						.uniqueResult()
						.toString())).intValue();
				
				return new PageBean(totalProperty, list);
			}
		});
	}

	// ==================== 新增/修改 BOM ====================
	@Override
	public void saveOrUpdateCPBom(CPBom entity) {
		Date now = new Date();

		// ========== 【核心：自动关联零件 ID】 ==========
		// 如果 part_id 是 0 或者 null，就自动查询 zd_cp_part
		if (entity.getPart_id() == null || entity.getPart_id() == 0) {
			if (entity.getPart_code() != null && !entity.getPart_code().trim().isEmpty()) {
				// 根据 part_code 查询唯一的零件
				String hql = "from CPPart where part_code = ?";
				List<CPPart> list = this.getHibernateTemplate().find(hql, entity.getPart_code().trim());
				
				if (list != null && !list.isEmpty()) {
					CPPart part = list.get(0);
					// 自动赋值查到的 part_id
					entity.setPart_id(part.getPart_id());
				}
			}
		}

		// 新增/修改逻辑
		if (entity.getBom_id() == null || entity.getBom_id() <= 0) {
			entity.setCreate_time(now);
			this.getHibernateTemplate().save(entity);
		} else {
			CPBom old = this.getHibernateTemplate().get(CPBom.class, entity.getBom_id());
			entity.setCreate_time(old.getCreate_time());
			this.getHibernateTemplate().update(entity);
		}
	}

	// ==================== 删除 BOM ====================
	@Override
	public void delCPBomById(Integer bomId) {
		CPBom bom = this.getHibernateTemplate().get(CPBom.class, bomId);
		if (bom != null) {
			this.getHibernateTemplate().delete(bom);
		}
	}

	// ==================== BOM列表（条件查询格式） ====================
	@SuppressWarnings("unchecked")
	public PageBean getCPBomList(final int pageSize, final int pageNo, final Map<String, String> map)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				StringBuilder sb1 = new StringBuilder();
				
				// 查询SQL
				sb.append("SELECT * FROM cp_bom a where 1=1 ");
				
				// 统计总数SQL
				sb1.append("select COUNT(*) from cp_bom a where 1=1 ");
				
				// 产品编码 模糊查询
				if (null != map.get("product_code") && !"".equals(map.get("product_code")))
				{
					sb.append(" and a.product_code like '%" + map.get("product_code") + "%' ");
					sb1.append(" and a.product_code like '%" + map.get("product_code") + "%' ");
				}
				
				// 产品名称 模糊查询
				if (null != map.get("product_name") && !"".equals(map.get("product_name")))
				{
					sb.append(" and a.product_name like '%" + map.get("product_name") + "%' ");
					sb1.append(" and a.product_name like '%" + map.get("product_name") + "%' ");
				}
				
				// 零件图号 模糊查询
				if (null != map.get("part_code") && !"".equals(map.get("part_code")))
				{
					sb.append(" and a.part_code like '%" + map.get("part_code") + "%' ");
					sb1.append(" and a.part_code like '%" + map.get("part_code") + "%' ");
				}
				
				// BOM版本 查询
				if (null != map.get("bom_version") && !"".equals(map.get("bom_version")))
				{
					sb.append(" and a.bom_version = '" + map.get("bom_version") + "' ");
					sb1.append(" and a.bom_version = '" + map.get("bom_version") + "' ");
				}
				
				// 排序
				sb.append(" order by a.bom_id asc  ");
				
				// 分页查询
				List<Object[]> list = session.createSQLQuery(sb.toString())
						.setFirstResult(pageNo)
						.setMaxResults(pageSize)
						.list();
				
				// 总条数
				int totalProperty = (Long.valueOf(session.createSQLQuery(sb1.toString())
						.uniqueResult()
						.toString())).intValue();
				
				return new PageBean(totalProperty, list);
			}
		});
	}

	// ==================== 供应商 分页条件查询 ====================
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getCPSupplierList(final int pageSize, final int pageNo, final Map<String, String> map)
	{
	    return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
	    {
	        public PageBean doInHibernate(Session session) throws HibernateException, SQLException
	        {
	            StringBuilder sb = new StringBuilder();
	            StringBuilder sb1 = new StringBuilder();

	            // 查询SQL
	            sb.append("SELECT * FROM zd_cp_supplier a where 1=1 ");
	            // 统计总数SQL
	            sb1.append("select COUNT(*) from zd_cp_supplier a where 1=1 ");

	            // 供应商编码 模糊查询
	            if (null != map.get("supplier_code") && !"".equals(map.get("supplier_code")))
	            {
	                sb.append(" and a.supplier_code like '%" + map.get("supplier_code") + "%' ");
	                sb1.append(" and a.supplier_code like '%" + map.get("supplier_code") + "%' ");
	            }
	            // 供应商名称 模糊查询
	            if (null != map.get("supplier_name") && !"".equals(map.get("supplier_name")))
	            {
	                sb.append(" and a.supplier_name like '%" + map.get("supplier_name") + "%' ");
	                sb1.append(" and a.supplier_name like '%" + map.get("supplier_name") + "%' ");
	            }
	            // 联系人 模糊查询
	            if (null != map.get("contact") && !"".equals(map.get("contact")))
	            {
	                sb.append(" and a.contact like '%" + map.get("contact") + "%' ");
	                sb1.append(" and a.contact like '%" + map.get("contact") + "%' ");
	            }

	            // 排序
	            sb.append(" order by a.supplier_id asc  ");

	            // 分页查询
	            List<Object[]> list = session.createSQLQuery(sb.toString())
	                    .setFirstResult(pageNo)
	                    .setMaxResults(pageSize)
	                    .list();

	            // 总条数
	            int totalProperty = (Long.valueOf(session.createSQLQuery(sb1.toString())
	                    .uniqueResult()
	                    .toString())).intValue();

	            return new PageBean(totalProperty, list);
	        }
	    });
	}

	// ==================== 供应商 新增/修改 ====================
	@Override
	public void saveOrUpdateCPSupplier(CPSupplier entity) {
	    Date now = new Date();

	    if (entity.getSupplier_id() == null || entity.getSupplier_id() <= 0) {
	        // 新增：设置创建时间
	        entity.setCreate_time(now);
	        // 默认状态启用
	        if (entity.getStatus() == null) {
	            entity.setStatus(1);
	        }
	        this.getHibernateTemplate().save(entity);
	    } else {
	        // 修改：先查旧数据，保留原创建时间
	        CPSupplier old = this.getHibernateTemplate().get(CPSupplier.class, entity.getSupplier_id());
	        entity.setCreate_time(old.getCreate_time());
	        this.getHibernateTemplate().update(entity);
	    }
	}

	// ==================== 根据ID 删除供应商 ====================
	@Override
	public void delCPSupplierById(Integer supplierId) {
	    CPSupplier supplier = this.getHibernateTemplate().get(CPSupplier.class, supplierId);
	    if (supplier != null) {
	        this.getHibernateTemplate().delete(supplier);
	    }
	}
	
	// ==================== 零件-供应商关联分页查询（详情弹窗专用） ====================
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getCPPartSupplierList(final int pageSize, final int pageNo, final Map<String, String> map)
	{
	    return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
	    {
	        public PageBean doInHibernate(Session session) throws HibernateException, SQLException
	        {
	            StringBuilder sb = new StringBuilder();
	            StringBuilder sb1 = new StringBuilder();
	            
	            // 联表SQL：zd_cp_part_supplier + zd_cp_supplier，带出供应商编码、名称
	            sb.append("SELECT ps.ps_id,ps.part_id,ps.supplier_id,s.supplier_code,s.supplier_name,")
	              .append("ps.purchase_price,ps.purchase_link,ps.supply_type,ps.is_default,")
	              .append("ps.status,ps.create_time,ps.remark ")
	              .append("FROM zd_cp_part_supplier ps ")
	              .append("LEFT JOIN zd_cp_supplier s ON ps.supplier_id = s.supplier_id ")
	              .append("where 1=1 ");
	            
	            // 统计总条数SQL
	            sb1.append("select COUNT(*) ")
	               .append("from zd_cp_part_supplier ps ")
	               .append("LEFT JOIN zd_cp_supplier s ON ps.supplier_id = s.supplier_id ")
	               .append("where 1=1 ");
	            
	            // 核心过滤条件：零件ID（前端详情窗口传参）
	            String partId = map.get("partId");
	            if (null != partId && !"".equals(partId))
	            {
	                sb.append(" and ps.part_id = " + partId + " ");
	                sb1.append(" and ps.part_id = " + partId + " ");
	            }
	            
	            // 按主键排序，和其他列表统一风格
	            sb.append(" order by ps.ps_id asc  ");
	            
	            // 分页查询
	            List<Object[]> list = session.createSQLQuery(sb.toString())
	                    .setFirstResult(pageNo)
	                    .setMaxResults(pageSize)
	                    .list();
	            
	            // 查询总记录数
	            int totalProperty = (Long.valueOf(session.createSQLQuery(sb1.toString())
	                    .uniqueResult()
	                    .toString())).intValue();
	            
	            return new PageBean(totalProperty, list);
	        }
	    });
	}
	@Override
	public void saveOrUpdateCPPartSupplier(CPPartSupplier entity) {
	    Date now = new Date();
	    if (entity.getPs_id() == null || entity.getPs_id() <= 0) {
	        // 新增
	        entity.setCreate_time(now);
	        if(entity.getStatus() == null){
	            entity.setStatus(1);
	        }
	        this.getHibernateTemplate().save(entity);
	    } else {
	        // 修改，保留原始创建时间
	        CPPartSupplier old = this.getHibernateTemplate().get(CPPartSupplier.class, entity.getPs_id());
	        entity.setCreate_time(old.getCreate_time());
	        this.getHibernateTemplate().update(entity);
	    }
	}

	@Override
	public void delCPPartSupplierById(Integer psId) {
	    CPPartSupplier supplierItem = this.getHibernateTemplate().get(CPPartSupplier.class, psId);
	    if(supplierItem != null){
	        this.getHibernateTemplate().delete(supplierItem);
	    }
	}
	@SuppressWarnings("unchecked")
	public PageBean getCPPurchaseApplyList(final int pageSize, final int pageNo, final Map<String, String> map)
	{
	    return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
	    {
	        public PageBean doInHibernate(Session session) throws HibernateException, SQLException
	        {
	            StringBuilder sb = new StringBuilder();
	            StringBuilder sb1 = new StringBuilder();
	            sb.append("SELECT * FROM cp_purchase_apply a where 1=1 ");
	            sb1.append("select COUNT(*) from cp_purchase_apply a where 1=1 ");

	            // 1. 申请单号
	            if (null != map.get("apply_no") && !"".equals(map.get("apply_no")))
	            {
	                sb.append(" and a.apply_no like '%" + map.get("apply_no") + "%' ");
	                sb1.append(" and a.apply_no like '%" + map.get("apply_no") + "%' ");
	            }
	            
	            // 2. 申请人
	            if (null != map.get("apply_emp_name") && !"".equals(map.get("apply_emp_name")))
	            {
	                sb.append(" and a.apply_emp_name like '%" + map.get("apply_emp_name") + "%' ");
	                sb1.append(" and a.apply_emp_name like '%" + map.get("apply_emp_name") + "%' ");
	            }
	            
	            // 3. 单据状态
	            if (null != map.get("apply_status") && !"".equals(map.get("apply_status")))
	            {
	                sb.append(" and a.apply_status = " + map.get("apply_status") + " ");
	                sb1.append(" and a.apply_status = " + map.get("apply_status") + " ");
	            }
	            
	            // 4. 🆕 项目名称（模糊查询）
	            if (null != map.get("project_name") && !"".equals(map.get("project_name")))
	            {
	                sb.append(" and a.project_name like '%" + map.get("project_name") + "%' ");
	                sb1.append(" and a.project_name like '%" + map.get("project_name") + "%' ");
	            }
	            
	            // 5. 🆕 开始日期（>=）
	            if (null != map.get("start_date") && !"".equals(map.get("start_date")))
	            {
	                sb.append(" and a.apply_date >= '" + map.get("start_date") + "' ");
	                sb1.append(" and a.apply_date >= '" + map.get("start_date") + "' ");
	            }
	            
	            // 6. 🆕 结束日期（<=）
	            if (null != map.get("end_date") && !"".equals(map.get("end_date")))
	            {
	                sb.append(" and a.apply_date <= '" + map.get("end_date") + "' ");
	                sb1.append(" and a.apply_date <= '" + map.get("end_date") + "' ");
	            }

	            sb.append(" order by a.apply_id desc  ");

	            List<Object[]> list = session.createSQLQuery(sb.toString())
	                    .setFirstResult(pageNo)
	                    .setMaxResults(pageSize)
	                    .list();

	            int totalProperty = (Long.valueOf(session.createSQLQuery(sb1.toString())
	                    .uniqueResult()
	                    .toString())).intValue();

	            return new PageBean(totalProperty, list);
	        }
	    });
	}
	
	@Override
	public void saveOrUpdateCPPurchaseApply(String operType, CPPurchaseApply main, List<CPPurchaseApplyDetail> detailList) {
	    Date now = new Date();
	    if ("add".equals(operType)) {
	        // 新增主表
	        main.setCreate_time(now);
	        main.setUpdate_time(now);
	        Integer applyId = (Integer) this.getHibernateTemplate().save(main);

	        // 批量插入明细
	        for (CPPurchaseApplyDetail detail : detailList) {
	            detail.setApply_id(applyId);
	            detail.setCreate_time(now);
	            detail.setUpdate_time(now);
	            BigDecimal qty = detail.getQty() == null ? BigDecimal.ZERO : detail.getQty();
	            BigDecimal unitPrice = detail.getUnit_price() == null ? BigDecimal.ZERO : detail.getUnit_price();
	            detail.setTotal_price(qty.multiply(unitPrice).setScale(2, BigDecimal.ROUND_HALF_UP));
	            this.getHibernateTemplate().save(detail);
	        }
	    } else {
	        // 修改主表：先查旧数据保留创建时间
	        CPPurchaseApply oldMain = this.getHibernateTemplate().get(CPPurchaseApply.class, main.getApply_id());
	        main.setCreate_time(oldMain.getCreate_time());
	        main.setUpdate_time(now);
	        this.getHibernateTemplate().update(main);

	        // 清空当前单据所有明细（编辑单据逻辑，不属于单独删除接口）
	        String delAllDetailHql = "delete from CPPurchaseApplyDetail where apply_id = ?";
	        this.getHibernateTemplate().bulkUpdate(delAllDetailHql, main.getApply_id());

	        // 新增新明细
	        for (CPPurchaseApplyDetail detail : detailList) {
	            detail.setApply_id(main.getApply_id());
	            detail.setCreate_time(now);
	            detail.setUpdate_time(now);
	            BigDecimal qty = detail.getQty() == null ? BigDecimal.ZERO : detail.getQty();
	            BigDecimal unitPrice = detail.getUnit_price() == null ? BigDecimal.ZERO : detail.getUnit_price();
	            detail.setTotal_price(qty.multiply(unitPrice).setScale(2, BigDecimal.ROUND_HALF_UP));
	            this.getHibernateTemplate().save(detail);
	        }
	    }
	}
	
	@Override
	@SuppressWarnings("unchecked")
	public List<CPPurchaseApplyDetail> getCPPurchaseApplyDetailByApplyId(Integer applyId) {
	    String hql = "from CPPurchaseApplyDetail where apply_id = ? order by detail_id asc";
	    return this.getHibernateTemplate().find(hql, applyId);
	}
	
	@Override
	public void delCPPurchaseApplyById(Integer applyId) {
	    CPPurchaseApply apply = this.getHibernateTemplate().get(CPPurchaseApply.class, applyId);
	    if (apply != null) {
	        this.getHibernateTemplate().delete(apply);
	    }
	}
	
	@Override
	public void delCPPurchaseApplyDetailById(Integer detailId) {
	    CPPurchaseApplyDetail detail = this.getHibernateTemplate().get(CPPurchaseApplyDetail.class, detailId);
	    if (detail != null) {
	        this.getHibernateTemplate().delete(detail);
	    }
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean approveCPPurchaseApply(final Integer applyId,final String approveEmpCode)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				sb.append("exec cp_PurchaseApplyConfirm " + applyId + ",'" + approveEmpCode + "';");				
				List<Object[]> list = session.createSQLQuery(sb.toString()).list();				
				return new PageBean(1, list);
			}
		});
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getCPStockVoucherInList(final int limit, final int start, final Map<String, String> paramMap) {
	    return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback() {
	        public PageBean doInHibernate(Session session) throws HibernateException, SQLException {
	            // ✅ 关联 xt_employee 表获取审核人姓名
	            StringBuilder sb = new StringBuilder("SELECT ")
	                    .append("a.voucher_id, a.voucher_no, a.voucher_date, a.acct_type, ")
	                    .append("a.order_no, a.project_name, a.product_model, a.warehouse_location, ")
	                    .append("a.receiver, a.receive_time, ")
	                    .append("a.out_emp, a.out_time, ")
	                    .append("a.opt_emp, ")
	                    .append("a.confirm_emp, a.confirm_date, a.confirm_flag, a.remark, ")
	                    // ✅ 关联查询审核人姓名
	                    .append("confirmEmp.name as confirm_emp_name, ")
	                    // ✅ 关联查询操作人姓名
	                    .append("optEmp.name as opt_emp_name ")
	                    .append("FROM dbo.cp_stock_voucher a ")
	                    .append("LEFT JOIN xt_employee confirmEmp ON a.confirm_emp = confirmEmp.code ")
	                    .append("LEFT JOIN xt_employee optEmp ON a.opt_emp = optEmp.code ")
	                    .append("WHERE 1=1 ");

	            StringBuilder sb1 = new StringBuilder("SELECT COUNT(1) FROM dbo.cp_stock_voucher a WHERE 1=1 ");

	            // 添加查询条件
	            String acctType = paramMap.get("acct_type");
	            if (acctType != null && !acctType.trim().isEmpty()) {
	                sb.append("AND a.acct_type like '").append(acctType).append("' ");
	                sb1.append("AND a.acct_type like '").append(acctType).append("' ");
	            }

	            String bDate = paramMap.get("voucher_bdate");
	            if (bDate != null && !bDate.trim().isEmpty()) {
	                sb.append("AND a.voucher_date >= '").append(bDate).append("' ");
	                sb1.append("AND a.voucher_date >= '").append(bDate).append("' ");
	            }

	            String eDate = paramMap.get("voucher_edate");
	            if (eDate != null && !eDate.trim().isEmpty()) {
	                sb.append("AND a.voucher_date <= '").append(eDate).append("' ");
	                sb1.append("AND a.voucher_date <= '").append(eDate).append("' ");
	            }

	            String confirmFlag = paramMap.get("confirm_flag");
	            if (confirmFlag != null && !confirmFlag.trim().isEmpty()) {
	                sb.append("AND a.confirm_flag = '").append(confirmFlag).append("' ");
	                sb1.append("AND a.confirm_flag = '").append(confirmFlag).append("' ");
	            }

	            String projectName = paramMap.get("project_name");
	            if (projectName != null && !projectName.trim().isEmpty()) {
	                sb.append("AND a.project_name LIKE '%").append(projectName).append("%' ");
	                sb1.append("AND a.project_name LIKE '%").append(projectName).append("%' ");
	            }

	            String productModel = paramMap.get("product_model");
	            if (productModel != null && !productModel.trim().isEmpty()) {
	                sb.append("AND a.product_model LIKE '%").append(productModel).append("%' ");
	                sb1.append("AND a.product_model LIKE '%").append(productModel).append("%' ");
	            }

	            String outEmp = paramMap.get("out_emp");
	            if (outEmp != null && !outEmp.trim().isEmpty()) {
	                sb.append("AND a.out_emp LIKE '%").append(outEmp).append("%' ");
	                sb1.append("AND a.out_emp LIKE '%").append(outEmp).append("%' ");
	            }

	            sb.append("ORDER BY a.voucher_id DESC ");

	            List<Object[]> list = session.createSQLQuery(sb.toString())
	                    .setFirstResult(start)
	                    .setMaxResults(limit)
	                    .list();

	            int totalProperty = 0;
	            Object countObj = session.createSQLQuery(sb1.toString()).uniqueResult();
	            if (countObj != null) {
	                totalProperty = Integer.parseInt(countObj.toString());
	            }

	            return new PageBean(totalProperty, list);
	        }
	    });
	}
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getCPStockVoucherDetailInList(final int limit, final int start, final Map<String,String> paramMap)
	{
	    return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
	    {
	        public PageBean doInHibernate(Session session) throws HibernateException, SQLException
	        {
	            StringBuilder sb = new StringBuilder();
	            StringBuilder sb1 = new StringBuilder();
	            sb.append("SELECT item_id,voucher_id,part_id,part_code,part_name,part_spec,stock_type,product_sn,sn_code,unit_price,unit,need_qty,acct_qty,total_price,batch_no,warehouse,supplier_id,supplier_name,remark ")
	              .append(" FROM dbo.cp_stock_voucher_detail WHERE 1=1 ");
	            sb1.append(" SELECT COUNT(1) FROM dbo.cp_stock_voucher_detail WHERE 1=1 ");

	            
	            Object voucherObj = paramMap.get("voucher_id");
	            String voucherId = null;
	            if(voucherObj != null){
	                voucherId = String.valueOf(voucherObj);
	            }
	            if(voucherId != null && !voucherId.trim().isEmpty()){
	                sb.append(" AND voucher_id = " + voucherId + " ");
	                sb1.append(" AND voucher_id = " + voucherId + " ");
	            }
	            sb.append(" ORDER BY item_id ASC ");

	            List<Object[]> list = session.createSQLQuery(sb.toString())
	                    .setFirstResult(start)
	                    .setMaxResults(limit)
	                    .list();

	            int totalProperty = 0;
	            Object countObj = session.createSQLQuery(sb1.toString()).uniqueResult();
	            if(countObj != null){
	                totalProperty = (Long.valueOf(countObj.toString())).intValue();
	            }
	            return new PageBean(totalProperty, list);
	        }
	    });
	}
	
	@Override
	public void delCPStockVoucherDetailInByVoucherId(final Integer voucherId) {
	    this.getHibernateTemplate().execute(new HibernateCallback<Object>() {
	        @Override
	        public Object doInHibernate(Session session) throws HibernateException, SQLException {
	            String sql = "DELETE FROM dbo.cp_stock_voucher_detail WHERE voucher_id = :voucherId";
	            session.createSQLQuery(sql)
	                   .setParameter("voucherId", voucherId)
	                   .executeUpdate();
	            return null;
	        }
	    });
	}

	@Override
	public void delCPStockVoucherInById(final Integer voucherId) {
	    this.getHibernateTemplate().execute(new HibernateCallback<Object>() {
	        @Override
	        public Object doInHibernate(Session session) throws HibernateException, SQLException {
	            String sql = "DELETE FROM dbo.cp_stock_voucher WHERE voucher_id = :voucherId";
	            session.createSQLQuery(sql)
	                   .setParameter("voucherId", voucherId)
	                   .executeUpdate();
	            return null;
	        }
	    });
	}
	
	// ==================== 库存台账查询（调用存储过程） ====================
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getCPStockAcctDetailList(final int limit, final int start, final Map<String, String> paramMap) {
	    return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback() {
	        public PageBean doInHibernate(Session session) throws HibernateException, SQLException {
	            // 获取参数
	            String partCode = paramMap.get("part_code");
	            String partName = paramMap.get("part_name");
	            String supplierName = paramMap.get("supplier_name");
	            
	            // 调用存储过程
	            String sql = "EXEC cp_GetStockAcctDetailList ?, ?, ?, ?, ?";	            
	            SQLQuery query = session.createSQLQuery(sql);
	            query.setParameter(0, partCode);
	            query.setParameter(1, partName);
	            query.setParameter(2, supplierName);
	            query.setParameter(3, start);
	            query.setParameter(4, limit);
	            
	            List<Object[]> list = query.list();
	            
	            // 获取总记录数
	            int totalProperty = 0;
	            if (list != null && !list.isEmpty()) {
	                Object[] firstRow = list.get(0);
	                if (firstRow != null && firstRow.length > 0) {
	                    // total_count 在最后一位（索引7）
	                    Object totalObj = firstRow[7];
	                    if (totalObj != null) {
	                        totalProperty = Integer.parseInt(totalObj.toString());
	                    }
	                }
	            }
	            
	            // 移除 total_count 字段，只返回前7个字段
	            List<Object[]> resultList = new ArrayList<Object[]>();
	            for (Object[] row : list) {
	                Object[] newRow = new Object[7];
	                System.arraycopy(row, 0, newRow, 0, 7);
	                resultList.add(newRow);
	            }
	            
	            return new PageBean(totalProperty, resultList);
	        }
	    });
	}
	
	// ==================== 零件出入库流水查询 ====================
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getCPStockAcctFlowList(final int limit, final int start, final Map<String, String> paramMap) {
	    return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback() {
	        public PageBean doInHibernate(Session session) throws HibernateException, SQLException {
	            StringBuilder sb = new StringBuilder();
	            StringBuilder sb1 = new StringBuilder();

	            sb.append("SELECT acct_id, part_id, acct_type, acct_qty, ")
	              .append("order_no, voucher_no, remark, operate_time,sn_code ")
	              .append("FROM cp_stock_acct_detail WHERE 1=1 ");

	            sb1.append("SELECT COUNT(1) FROM cp_stock_acct_detail WHERE 1=1 ");

	            try {
	                // 从 paramMap 获取参数
	                String partId = null;
	                String bdate = null;
	                String edate = null;
	                
	                if (paramMap != null) {
	                    Object partIdObj = paramMap.get("part_id");
	                    if (partIdObj != null) {
	                        partId = partIdObj.toString();
	                    }
	                    
	                    Object bdateObj = paramMap.get("bdate");
	                    if (bdateObj != null) {
	                        bdate = bdateObj.toString();
	                    }
	                    
	                    Object edateObj = paramMap.get("edate");
	                    if (edateObj != null) {
	                        edate = edateObj.toString();
	                    }
	                }

	                if (partId != null && !partId.trim().isEmpty()) {
	                    sb.append("AND part_id = ").append(partId).append(" ");
	                    sb1.append("AND part_id = ").append(partId).append(" ");
	                }

	                if (bdate != null && !bdate.trim().isEmpty()) {
	                    sb.append("AND operate_time >= '").append(bdate).append("' ");
	                    sb1.append("AND operate_time >= '").append(bdate).append("' ");
	                }

	                if (edate != null && !edate.trim().isEmpty()) {
	                    sb.append("AND operate_time <= '").append(edate).append("' ");
	                    sb1.append("AND operate_time <= '").append(edate).append("' ");
	                }
	            } catch (Exception e) {
	                e.printStackTrace();
	            }

	            sb.append("ORDER BY operate_time DESC, acct_id DESC ");

	            List<Object[]> list = session.createSQLQuery(sb.toString())
	                    .setFirstResult(start)
	                    .setMaxResults(limit)
	                    .list();

	            int totalProperty = 0;
	            Object countObj = session.createSQLQuery(sb1.toString()).uniqueResult();
	            if (countObj != null) {
	                totalProperty = Integer.parseInt(countObj.toString());
	            }

	            return new PageBean(totalProperty, list);
	        }
	    });
	}
	
	// ==================== 入库单审核 ====================	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean confirmCPStockVoucherIn(final Integer applyId,final String approveEmpCode)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				sb.append("exec cp_ConfirmStockVoucherIn " + applyId + ",'" + approveEmpCode + "';");				
				List<Object[]> list = session.createSQLQuery(sb.toString()).list();				
				return new PageBean(1, list);
			}
		});		
	}
	
	// ==================== 设备整机出库单列表 ====================
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getCPDeviceOrderList(final int pageSize, final int pageNo, final Map<String, String> paramMap) {
	    return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback() {
	        public PageBean doInHibernate(Session session) throws HibernateException, SQLException {
	            StringBuilder sb = new StringBuilder();
	            StringBuilder sb1 = new StringBuilder();

	            sb.append("SELECT order_id, order_no, product_code, product_name, product_spec, ")
	              .append("device_sn, order_qty, project_name, dept_name, receiver, ")
	              .append("receiver_time, order_type, opt_emp, confirm_emp, confirm_date, ")
	              .append("confirm_flag, remark, create_time, update_time ")
	              .append("FROM cp_device_order WHERE 1=1 ");

	            sb1.append("SELECT COUNT(1) FROM cp_device_order WHERE 1=1 ");

	            String orderNo = paramMap.get("order_no");
	            if (orderNo != null && !orderNo.trim().isEmpty()) {
	                sb.append("AND order_no LIKE '%").append(orderNo).append("%' ");
	                sb1.append("AND order_no LIKE '%").append(orderNo).append("%' ");
	            }

	            String productName = paramMap.get("product_name");
	            if (productName != null && !productName.trim().isEmpty()) {
	                sb.append("AND product_name LIKE '%").append(productName).append("%' ");
	                sb1.append("AND product_name LIKE '%").append(productName).append("%' ");
	            }

	            String confirmFlag = paramMap.get("confirm_flag");
	            if (confirmFlag != null && !confirmFlag.trim().isEmpty()) {
	                sb.append("AND confirm_flag = '").append(confirmFlag).append("' ");
	                sb1.append("AND confirm_flag = '").append(confirmFlag).append("' ");
	            }

	            String bDate = paramMap.get("bdate");
	            if (bDate != null && !bDate.trim().isEmpty()) {
	                sb.append("AND create_time >= '").append(bDate).append("' ");
	                sb1.append("AND create_time >= '").append(bDate).append("' ");
	            }

	            String eDate = paramMap.get("edate");
	            if (eDate != null && !eDate.trim().isEmpty()) {
	                sb.append("AND create_time <= '").append(eDate).append("' ");
	                sb1.append("AND create_time <= '").append(eDate).append("' ");
	            }

	            sb.append("ORDER BY order_id DESC ");

	            List<Object[]> list = session.createSQLQuery(sb.toString())
	                    .setFirstResult(pageNo)
	                    .setMaxResults(pageSize)
	                    .list();

	            int totalProperty = 0;
	            Object countObj = session.createSQLQuery(sb1.toString()).uniqueResult();
	            if (countObj != null) {
	                totalProperty = Integer.parseInt(countObj.toString());
	            }

	            return new PageBean(totalProperty, list);
	        }
	    });
	}

	// ==================== 设备整机出库明细查询 ====================
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getCPDeviceOrderDetailList(final int pageSize, final int pageNo, final Map<String, String> paramMap) {
	    return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback() {
	        public PageBean doInHibernate(Session session) throws HibernateException, SQLException {
	            StringBuilder sb = new StringBuilder();
	            StringBuilder sb1 = new StringBuilder();

	            sb.append("SELECT item_id, order_id, part_id, part_code, part_name, part_spec, ")
	              .append("unit, out_qty, remark ")
	              .append("FROM cp_device_order_detail WHERE 1=1 ");

	            sb1.append("SELECT COUNT(1) FROM cp_device_order_detail WHERE 1=1 ");

	            String orderId = paramMap.get("order_id");
	            if (orderId != null && !orderId.trim().isEmpty()) {
	                sb.append("AND order_id = ").append(orderId).append(" ");
	                sb1.append("AND order_id = ").append(orderId).append(" ");
	            }

	            sb.append("ORDER BY item_id ASC ");

	            List<Object[]> list = session.createSQLQuery(sb.toString())
	                    .setFirstResult(pageNo)
	                    .setMaxResults(pageSize)
	                    .list();

	            int totalProperty = 0;
	            Object countObj = session.createSQLQuery(sb1.toString()).uniqueResult();
	            if (countObj != null) {
	                totalProperty = Integer.parseInt(countObj.toString());
	            }

	            return new PageBean(totalProperty, list);
	        }
	    });
	}

	// ==================== 保存设备整机出库单 ====================
	@Override
	public void saveCPDeviceOrder(String operType, CPDeviceOrder main, List<CPDeviceOrderDetail> detailList) {
	    Date now = new Date();
	    if ("add".equals(operType)) {
	        main.setCreate_time(now);
	        main.setUpdate_time(now);
	        Integer orderId = (Integer) this.getHibernateTemplate().save(main);

	        for (CPDeviceOrderDetail detail : detailList) {
	            detail.setOrder_id(orderId);
	            this.getHibernateTemplate().save(detail);
	        }
	    } else {
	        CPDeviceOrder old = this.getHibernateTemplate().get(CPDeviceOrder.class, main.getOrder_id());
	        main.setCreate_time(old.getCreate_time());
	        main.setUpdate_time(now);
	        this.getHibernateTemplate().update(main);

	        String delHql = "delete from CPDeviceOrderDetail where order_id = ?";
	        this.getHibernateTemplate().bulkUpdate(delHql, main.getOrder_id());

	        for (CPDeviceOrderDetail detail : detailList) {
	            detail.setOrder_id(main.getOrder_id());
	            this.getHibernateTemplate().save(detail);
	        }
	    }
	}

	// ==================== 删除设备整机出库单 ====================
	@Override
	public void delCPDeviceOrderById(Integer orderId) {
	    CPDeviceOrder order = this.getHibernateTemplate().get(CPDeviceOrder.class, orderId);
	    if (order != null) {
	        this.getHibernateTemplate().delete(order);
	    }
	}

	@Override
	public void delCPDeviceOrderDetailByOrderId(Integer orderId) {
	    String hql = "delete from CPDeviceOrderDetail where order_id = ?";
	    this.getHibernateTemplate().bulkUpdate(hql, orderId);
	}

	// ==================== 审核设备整机出库单 ====================
	@SuppressWarnings("unchecked")
	@Override
	public PageBean confirmCPDeviceOrder(final Integer orderId, final String confirmEmp) {
	    return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback() {
	        public PageBean doInHibernate(Session session) throws HibernateException, SQLException {
	            String sql = "EXEC cp_ConfirmDeviceOrder ?, ?";
	            SQLQuery query = session.createSQLQuery(sql);
	            query.setParameter(0, orderId);
	            query.setParameter(1, confirmEmp);
	            List<Object[]> list = query.list();
	            return new PageBean(list.size(), list);
	        }
	    });
	}

	// ==================== 根据产品编码获取BOM ====================
	@SuppressWarnings("unchecked")
	@Override
	public List<CPBom> getBomByProductCode(String productCode) {
	    String hql = "from CPBom where product_code = ?";
	    return this.getHibernateTemplate().find(hql, productCode);
	}	
	
	// ==================== 保存零件出库单 ====================
	@Override
	public void saveCPStockVoucherOut(String operType, CPStockVoucher main, List<CPStockVoucherDetail> detailList) {
	    Date now = new Date();
	    if ("add".equals(operType)) {
	        // 生成单号
	        String voucherNo = generateVoucherNo(main.getAcct_type());
	        main.setVoucher_no(voucherNo);
	        main.setVoucher_date(now);
	        
	        Integer voucherId = (Integer) this.getHibernateTemplate().save(main);
	        for (CPStockVoucherDetail detail : detailList) {
	            detail.setVoucher_id(voucherId);
	            this.getHibernateTemplate().save(detail);
	        }
	    } else {
	        CPStockVoucher old = this.getHibernateTemplate().get(CPStockVoucher.class, main.getVoucher_id());
	        main.setVoucher_date(old.getVoucher_date());
	        this.getHibernateTemplate().update(main);

	        String delHql = "delete from CPStockVoucherDetail where voucher_id = ?";
	        this.getHibernateTemplate().bulkUpdate(delHql, main.getVoucher_id());

	        for (CPStockVoucherDetail detail : detailList) {
	            detail.setVoucher_id(main.getVoucher_id());
	            this.getHibernateTemplate().save(detail);
	        }
	    }
	}
	// ==================== 保存零件入库单 ====================
	@Override
	public void saveCPStockVoucherIn(String operType, CPStockVoucher main, List<CPStockVoucherDetail> detailList) {
	    Date now = new Date();
	    if ("add".equals(operType)) {
	        // 生成入库单号
	        String voucherNo = generateVoucherNo(main.getAcct_type());
	        main.setVoucher_no(voucherNo);
	        main.setVoucher_date(now);
	        
	        // confirm_flag 默认为 0
	        if (main.getConfirm_flag() == null || main.getConfirm_flag().isEmpty()) {
	            main.setConfirm_flag("0");
	        }
	        
	        Integer voucherId = (Integer) this.getHibernateTemplate().save(main);
	        for (CPStockVoucherDetail detail : detailList) {
	            detail.setVoucher_id(voucherId);
	            this.getHibernateTemplate().save(detail);
	        }
	    } else {
	        // 修改
	        CPStockVoucher old = this.getHibernateTemplate().get(CPStockVoucher.class, main.getVoucher_id());
	        main.setVoucher_date(old.getVoucher_date());
	        this.getHibernateTemplate().update(main);

	        String delHql = "delete from CPStockVoucherDetail where voucher_id = ?";
	        this.getHibernateTemplate().bulkUpdate(delHql, main.getVoucher_id());

	        for (CPStockVoucherDetail detail : detailList) {
	            detail.setVoucher_id(main.getVoucher_id());
	            this.getHibernateTemplate().save(detail);
	        }
	    }
	}
	// ==================== 删除零件出库单主表 ====================
	@Override
	public void delCPStockVoucherOutById(Integer voucherId) {
	    CPStockVoucher voucher = this.getHibernateTemplate().get(CPStockVoucher.class, voucherId);
	    if (voucher != null) {
	        this.getHibernateTemplate().delete(voucher);
	    }
	}

	// ==================== 删除零件出库单明细 ====================
	@Override
	public void delCPStockVoucherDetailOutByVoucherId(Integer voucherId) {
	    String hql = "delete from CPStockVoucherDetail where voucher_id = ?";
	    this.getHibernateTemplate().bulkUpdate(hql, voucherId);
	}
	
	// ==================== 生成单据编号 ====================
	public synchronized String generateVoucherNo(String acctType) {
	    // 前缀：1_=入库 RK，2_=出库 CK
	    String prefix = acctType.startsWith("1") ? "CPRK" : "CPCK";
	    String today = new SimpleDateFormat("yyyyMMdd").format(new Date());
	    String todayPrefix = prefix + today;
	    
	    // 查询今天最大的单号
	    String hql = "SELECT MAX(voucher_no) FROM CPStockVoucher WHERE voucher_no LIKE ?";
	    List<String> list = this.getHibernateTemplate().find(hql, todayPrefix + "%");
	    
	    String maxNo = (list != null && !list.isEmpty()) ? list.get(0) : null;
	    
	    int seq = 1;
	    if (maxNo != null && maxNo.length() >= 12) {
	        String seqStr = maxNo.substring(maxNo.length() - 4);
	        try {
	            seq = Integer.parseInt(seqStr) + 1;
	        } catch (NumberFormatException e) {
	            seq = 1;
	        }
	    }
	    
	    return todayPrefix + String.format("%04d", seq);
	}
	
	// ==================== 审核出库单（调用存储过程） ====================
	@SuppressWarnings("unchecked")
	@Override
	public PageBean confirmCPStockVoucherOut(final Integer voucherId, final String confirmEmp) {
	    return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback() {
	        public PageBean doInHibernate(Session session) throws HibernateException, SQLException {
	            String sql = "EXEC cp_ConfirmStockVoucherOut ?, ?";
	            SQLQuery query = session.createSQLQuery(sql);
	            query.setParameter(0, voucherId);
	            query.setParameter(1, confirmEmp);
	            List<Object[]> list = query.list();
	            return new PageBean(list.size(), list);
	        }
	    });
	}
	
	// ==================== 查询零件库存 ====================
	@SuppressWarnings("unchecked")
	@Override
	public Integer getPartStock(final Integer partId) {
	    return (Integer) this.getHibernateTemplate().execute(new HibernateCallback() {
	        public Object doInHibernate(Session session) throws HibernateException, SQLException {
	            String sql = "SELECT ISNULL(SUM(CASE WHEN LEFT(acct_type, 1) = '1' THEN acct_qty WHEN LEFT(acct_type, 1) = '2' THEN -acct_qty ELSE 0 END), 0) FROM cp_stock_acct_detail WHERE part_id = ?";
	            SQLQuery query = session.createSQLQuery(sql);
	            query.setParameter(0, partId);
	            Object result = query.uniqueResult();
	            
	            if (result == null) {
	                return 0;
	            }
	            if (result instanceof BigDecimal) {
	                return ((BigDecimal) result).intValue();
	            }
	            if (result instanceof Integer) {
	                return (Integer) result;
	            }
	            return Integer.parseInt(result.toString());
	        }
	    });
	}
	// ==================== 生成采购申请单号 ====================
	public synchronized String generatePurchaseApplyNo() {
	    // 前缀：CPCG
	    String prefix = "CPCG";
	    String today = new SimpleDateFormat("yyyyMMdd").format(new Date());
	    String todayPrefix = prefix + today;
	    
	    // 查询今天最大的申请单号
	    String hql = "SELECT MAX(apply_no) FROM CPPurchaseApply WHERE apply_no LIKE ?";
	    List<String> list = this.getHibernateTemplate().find(hql, todayPrefix + "%");
	    
	    String maxNo = (list != null && !list.isEmpty()) ? list.get(0) : null;
	    
	    int seq = 1;
	    if (maxNo != null && maxNo.length() >= 12) {
	        String seqStr = maxNo.substring(maxNo.length() - 4);
	        try {
	            seq = Integer.parseInt(seqStr) + 1;
	        } catch (NumberFormatException e) {
	            seq = 1;
	        }
	    }
	    
	    return todayPrefix + String.format("%04d", seq);
	}
	@Override
	public Integer saveCPSupplierAndGetId(CPSupplier supplier) {
	    Date now = new Date();
	    supplier.setCreate_time(now);
	    return (Integer) this.getHibernateTemplate().save(supplier);
	}
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getCPStockVoucherOutList(final int limit, final int start, final Map<String, String> paramMap) {
	    return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback() {
	        public PageBean doInHibernate(Session session) throws HibernateException, SQLException {
	            StringBuilder sb = new StringBuilder();
	            StringBuilder sb1 = new StringBuilder();
	            
	            sb.append("SELECT ")
	              .append("a.voucher_id, ")                // 1
	              .append("a.voucher_no, ")                // 2
	              .append("a.voucher_date, ")              // 3
	              .append("a.acct_type, ")                 // 4
	              .append("a.order_no, ")                  // 5
	              .append("a.project_name, ")              // 6
	              .append("a.product_model, ")             // 7
	              .append("a.warehouse_location, ")        // 8
	              .append("a.receiver, ")                  // 9
	              .append("a.receive_time, ")              // 10
	              .append("receiverEmp.name as receiver_name, ")            // 11 receiver_name
	              .append("a.out_emp, ")                   // 12
	              .append("a.out_time, ")                  // 13
	              .append("outEmp.name as out_emp_name, ")                 // 14 out_emp_name
	              .append("a.opt_emp, ")                   // 15
	              .append("optEmp.name as opt_emp_name, ")                 // 16 opt_emp_name
	              .append("a.confirm_emp, ")               // 17
	              .append("a.confirm_date, ")              // 18
	              .append("confirmEmp.name as confirm_emp_name, ")             // 19 confirm_emp_name
	              .append("a.confirm_flag, ")              // 20
	              .append("a.remark ")                     // 21
	              .append("FROM dbo.cp_stock_voucher a ")
	              .append("LEFT JOIN xt_employee receiverEmp ON a.receiver = receiverEmp.code ")
	              .append("LEFT JOIN xt_employee outEmp ON a.out_emp = outEmp.code ")
	              .append("LEFT JOIN xt_employee optEmp ON a.opt_emp = optEmp.code ")
	              .append("LEFT JOIN xt_employee confirmEmp ON a.confirm_emp = confirmEmp.code ")
	              .append("WHERE 1=1 ");

	            sb1.append("SELECT COUNT(1) FROM dbo.cp_stock_voucher a WHERE 1=1 ");

	            // 默认查询出库（acct_type 以 2 开头）
	            String acctType = paramMap.get("acct_type");
	            if (acctType != null && !acctType.trim().isEmpty()) {
	                sb.append("AND a.acct_type like '").append(acctType).append("' ");
	                sb1.append("AND a.acct_type like '").append(acctType).append("' ");
	            } else {
	                sb.append("AND a.acct_type LIKE '2%' ");
	                sb1.append("AND a.acct_type LIKE '2%' ");
	            }

	            // 出库单号
	            String voucherNo = paramMap.get("voucher_no");
	            if (voucherNo != null && !voucherNo.trim().isEmpty()) {
	                sb.append("AND a.voucher_no LIKE '%").append(voucherNo).append("%' ");
	                sb1.append("AND a.voucher_no LIKE '%").append(voucherNo).append("%' ");
	            }

	            // 开始日期
	            String bDate = paramMap.get("voucher_bdate");
	            if (bDate != null && !bDate.trim().isEmpty()) {
	                sb.append("AND a.voucher_date >= '").append(bDate).append("' ");
	                sb1.append("AND a.voucher_date >= '").append(bDate).append("' ");
	            }

	            // 结束日期
	            String eDate = paramMap.get("voucher_edate");
	            if (eDate != null && !eDate.trim().isEmpty()) {
	                sb.append("AND a.voucher_date <= '").append(eDate).append("' ");
	                sb1.append("AND a.voucher_date <= '").append(eDate).append("' ");
	            }

	            // 审核状态
	            String confirmFlag = paramMap.get("confirm_flag");
	            if (confirmFlag != null && !confirmFlag.trim().isEmpty()) {
	                sb.append("AND a.confirm_flag = '").append(confirmFlag).append("' ");
	                sb1.append("AND a.confirm_flag = '").append(confirmFlag).append("' ");
	            }

	            // 产品名称
	            String projectName = paramMap.get("project_name");
	            if (projectName != null && !projectName.trim().isEmpty()) {
	                sb.append("AND a.project_name LIKE '%").append(projectName).append("%' ");
	                sb1.append("AND a.project_name LIKE '%").append(projectName).append("%' ");
	            }

	            // 产品型号
	            String productModel = paramMap.get("product_model");
	            if (productModel != null && !productModel.trim().isEmpty()) {
	                sb.append("AND a.product_model LIKE '%").append(productModel).append("%' ");
	                sb1.append("AND a.product_model LIKE '%").append(productModel).append("%' ");
	            }

	            // 出库人
	            String outEmp = paramMap.get("out_emp");
	            if (outEmp != null && !outEmp.trim().isEmpty()) {
	                sb.append("AND a.out_emp LIKE '%").append(outEmp).append("%' ");
	                sb1.append("AND a.out_emp LIKE '%").append(outEmp).append("%' ");
	            }

	            sb.append("ORDER BY a.voucher_id DESC ");

	            List<Object[]> list = session.createSQLQuery(sb.toString())
	                    .setFirstResult(start)
	                    .setMaxResults(limit)
	                    .list();

	            int totalProperty = 0;
	            Object countObj = session.createSQLQuery(sb1.toString()).uniqueResult();
	            if (countObj != null) {
	                totalProperty = Integer.parseInt(countObj.toString());
	            }

	            return new PageBean(totalProperty, list);
	        }
	    });
	}
	// ==================== 根据零件ID查询库存中的序列号 ====================
	@SuppressWarnings("unchecked")
	@Override
	public List<String> getSnCodeByPartId(final Integer partId) {
	    return (List<String>) this.getHibernateTemplate().execute(new HibernateCallback() {
	        public Object doInHibernate(Session session) throws HibernateException, SQLException {
	            String sql = "SELECT sn_code FROM cp_stock_acct_detail WHERE part_id = ? " +
	                         "AND sn_code IS NOT NULL AND sn_code != '' " +
	                         "GROUP BY sn_code " +
	                         "HAVING SUM(CASE WHEN LEFT(acct_type, 1) = '1' THEN 1 " +
	                         "            WHEN LEFT(acct_type, 1) = '2' THEN -1 " +
	                         "            ELSE 0 END) > 0";
	            SQLQuery query = session.createSQLQuery(sql);
	            query.setParameter(0, partId);
	            return query.list();
	        }
	    });
	}
	// ==================== 根据产品编码和版本号获取BOM中所有零件ID ====================
	@SuppressWarnings("unchecked")
	@Override
	public List<Integer> getCPBomPartIdsByProductCodeAndVersion(final String productCode, final String bomVersion) {
	    return (List<Integer>) this.getHibernateTemplate().execute(new HibernateCallback() {
	        public Object doInHibernate(Session session) throws HibernateException, SQLException {
	            String sql = "SELECT DISTINCT part_id FROM cp_bom WHERE product_code = ? AND bom_version = ? AND part_id IS NOT NULL AND part_id > 0";
	            SQLQuery query = session.createSQLQuery(sql);
	            query.setParameter(0, productCode);
	            query.setParameter(1, bomVersion);
	            return query.list();
	        }
	    });
	}	
}