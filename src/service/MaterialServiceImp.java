package service;

import java.math.BigDecimal;
import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.Date;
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
import material.ShipReq;
import material.ShipReqDetail;
import material.Stock;
import material.Supplier;
import org.apache.commons.lang.StringUtils;
import org.apache.commons.logging.Log;
import org.apache.commons.logging.LogFactory;
import pojo.Report;
import project.MessageRecord;
import util.PageBean;
import dao.CommonDao;
import dao.MaterialDao;
import dao.MessageDao;
import dao.ZdDao;
import dictinfo.CAgency;
import dictinfo.CAgencyAddress;
import dictinfo.XtEmployee;
import fr.opensagres.xdocreport.document.IXDocReport;
import fr.opensagres.xdocreport.template.IContext;
import fr.opensagres.xdocreport.template.formatter.FieldsMetadata;

public class MaterialServiceImp implements MaterialService
{
	private static final Log	log	= LogFactory.getLog(MaterialServiceImp.class);
	private MaterialDao materialDao;
	
	private ZdDao zdDao;
	
	private CommonDao commonDao;
	
	private MessageDao messageDao;
	
	public void setCommonDao(CommonDao commonDao)
	{
		this.commonDao = commonDao;
	}
	public void setZdDao(ZdDao zdDao)
	{
		this.zdDao = zdDao;
	}
	public void setMaterialDao(MaterialDao materialDao)
	{
		this.materialDao = materialDao;
	}
	
	public void setMessageDao(MessageDao messageDao)
	{
		this.messageDao = messageDao;
	}
	//------------------------------------------------采购申请单--------------------------------------------------
	@SuppressWarnings("unchecked")
	public PageBean getPurchaseReqPage(int pageSize,int pageNo,Map<String, String> map)
	{
		return materialDao.getPurchaseReqPage(pageSize, pageNo,map);
	}
	//根据供货商生成采购计划
	public Integer createPurchaseReq(Integer supplierId,Integer reqId,String empCode,String empName){
		if (reqId==-1)
		{
			PurchaseReq req = new PurchaseReq();
			String reqNo= commonDao.getNewDateId("max_m_purchase_req_id", "yyyyMMdd", 4);
			req.setReq_no(reqNo);
			req.setReq_emp(empCode);
			req.setReq_emp_name(empName);
			req.setReq_time(new Timestamp(new Date().getTime()));
			req.setIs_save("0");
			req.setDept_confirm_flag("0");
			materialDao.savePurchaseReq(req);
			reqId= req.getReq_id();
		}
		int newId = reqId;
		Supplier supplier = zdDao.getSupplierInfo(supplierId);
		PurchaseReqDetail detail = new PurchaseReqDetail();
		detail.setReq_id(newId);
		detail.setS_id(supplier.getId());
		detail.setKind(supplier.getKind());
		detail.setName(supplier.getName());
		detail.setBrand(supplier.getBrand());
		detail.setSpec(supplier.getSpec());
		detail.setAmount(0);
		detail.setUnit(supplier.getUnit());
		//查询最后一次供货商信息
		Stock stock = materialDao.getStockById(supplier.getId());
		if (null != stock)
		{
			if (StringUtils.isNotEmpty(stock.getAgency_code()))
			{
				detail.setAgency_code(stock.getAgency_code());
				detail.setAgency_name(stock.getAgency_name());
			}
		}
		materialDao.savePurchaseReqDetail(detail);
		// ----------------------------插入消息队列
		MessageRecord mr = new MessageRecord();
		mr.setMessage_id(commonDao.getNewId("max_message_id"));
		mr.setMessage_type("M");
		mr.setMessage_content("您有新的耗材申请需要处理");
		mr.setSend_emp(empName);
		mr.setWechat_no("18511835076");
//		mr.setWechat_no("18511835076|27941511|13683678318|liu.shuchun|mushroom4149|13811958233|13811680665");
		mr.setReceive_emp("部门经理");
		mr.setOccur_time(new Timestamp(new Date().getTime()));
		mr.setStatus("2");
		messageDao.saveMessageRecord(mr);
		
		return reqId;
	}
	public void updatePurchaseReq(Integer reqId)
	{
		PurchaseReq pr = materialDao.getPurchaseReq(reqId);
		pr.setIs_save("1");
		materialDao.updatePurchaseReq(pr);
		
	}
	public void delPurchaseReq(Integer reqId)
	{
		materialDao.delPurchaseReq(reqId);
		materialDao.delPurchaseReqDetailById(reqId);
	}
	
	//采购申请单明细
	public List<Object[]> getPurchaseReqDetailByCode(Integer reqId)
	{
		return materialDao.getPurchaseReqDetailByCode(reqId);
	}
	public List<PurchaseReqDetail> getPurchaseReqDetailByEmp(Map<String, String> map){
		return materialDao.getPurchaseReqDetailByEmp(map);
	}
	public void savePurchaseReqDetail(PurchaseReqDetail prc)
	{
		materialDao.savePurchaseReqDetail(prc);
	}
	public void updatePurchaseReqDetail(PurchaseReqDetail prc)
	{
		Integer amount = prc.getAmount();
		String agencyCode = prc.getAgency_code();
		String agencyName = prc.getAgency_name();
		PurchaseReqDetail detail=materialDao.getPurchaseReqDetailById(prc);
		if (null != amount  && amount != 0)
		{
			detail.setAmount(amount);
		}
		if (StringUtils.isNotEmpty(agencyCode))
		{
			detail.setAgency_code(agencyCode);
			detail.setAgency_name(agencyName);
		}
		materialDao.updatePurchaseReqDetail(detail);
	}
	public void delPurchaseReqDetail(PurchaseReqDetail prc)
	{
		Integer reqId = prc.getReq_id();
		materialDao.delPurchaseReqDetail(prc);
		//如果是最后一条细目，那么将主数据一并删除
		List<PurchaseReqDetail> list = materialDao.getPurchaseReqDetailByReqId(reqId);
		if (list.isEmpty()||list.size()==0)
		{
			materialDao.delPurchaseReq(reqId);
		}
	}
	// 部门审核
	public void confirmDept(Integer reqId,String fConfirm,String fConfirmName){
		PurchaseReq purchaseReq = materialDao.getPurchaseReq(reqId);
		
		purchaseReq.setDept_confirm_flag("1");
		purchaseReq.setDept_emp(fConfirm);
		purchaseReq.setDept_emp_name(fConfirmName);
		purchaseReq.setDept_time(new Timestamp(new Date().getTime()));
		materialDao.updatePurchaseReq(purchaseReq);
		
		MessageRecord mr = new MessageRecord();
		mr.setMessage_id(commonDao.getNewId("max_message_id"));
		mr.setMessage_type("M");
		mr.setMessage_content("耗材申请部门审核已通过");
		mr.setSend_emp(fConfirmName);
		mr.setWechat_no("18511835076");
//		mr.setWechat_no("18511835076|27941511|13683678318|liu.shuchun|mushroom4149|13811958233|13811680665");
		mr.setReceive_emp("周红英");
		mr.setOccur_time(new Timestamp(new Date().getTime()));
		mr.setStatus("2");
		messageDao.saveMessageRecord(mr);
	}
	
	// 生成采购订单
	public void createPurchaseOrder(Integer reqId,String empCode,String empName){
		
		materialDao.createPurchaseOrder(reqId, empCode, empName);
	}
	//------------------------------------------------采购订单----------------------------------------------------------
	@SuppressWarnings("unchecked")
	public PageBean getPurchaseOrderPage(int pageSize,int pageNo,Map<String, String> map)
	{
		return materialDao.getPurchaseOrderPage(pageSize, pageNo,map);
	}
	//根据采购订单生成入库单据
	public Integer createInStock(Integer inId,Integer orderId,String empCode,String empName){
		PurchaseOrder order= materialDao.getPurchaseOrder(orderId);
		
		InStock inStock = new InStock();
		String inNo= commonDao.getNewDateId("max_m_in_stock_id", "yyyyMMdd", 4);
		inStock.setIn_no(inNo);
		inStock.setIn_emp(empCode);
		inStock.setIn_emp_name(empName);
		inStock.setOccur_time(new Timestamp(new Date().getTime()));
		inStock.setIs_save("0");
		inStock.setAgency_code(order.getAgency_code());
		inStock.setAgency_name(order.getAgency_name());
		inStock.setOrder_id(orderId);//入库关联对应的采购订单
		materialDao.saveInStock(inStock);
		inId= inStock.getIn_id();
		int newId = inId;
		
		List<PurchaseOrderDetail> orderList = materialDao.getPurchaseOrderDetailByOrderId(orderId);
		for (PurchaseOrderDetail orderDetail : orderList)
		{
			if (!"2".equals(orderDetail.getFinish_flag()))
			{
				InStockDetail detail = new InStockDetail();
				detail.setIn_id(newId);
				detail.setS_id(orderDetail.getS_id());
				detail.setKind(orderDetail.getKind());
				detail.setName(orderDetail.getName());
				detail.setSpec(orderDetail.getSpec());
				detail.setUnit(orderDetail.getUnit());
				detail.setOrder_amount(orderDetail.getAmount());
				detail.setRemain_amount(orderDetail.getRemain_amount());
				detail.setIn_amount(0);
				materialDao.saveInStockDetail(detail);
			}
		}
		return inId;
	}
	public void savePurchaseOrder(PurchaseOrder po)
	{
		String orderNo= commonDao.getNewDateId("max_m_purchase_order_id", "yyyyMMdd", 4);
		if("1".equals(po.getIs_inland())){
			po.setOrder_no("XYDY-SH-"+orderNo);
		}
		if("0".equals(po.getIs_inland())){
			po.setOrder_no("XYDY-PO-"+orderNo);
		}
		po.setOrder_time(new Timestamp(new Date().getTime()));
		materialDao.savePurchaseOrder(po);
	}
	//订单备注更新
	public void updatePurchaseOrder(PurchaseOrder po)
	{
		String memo = po.getMemo();
		PurchaseOrder purchaseOrder = materialDao.getPurchaseOrder(po.getOrder_id());
		purchaseOrder.setMemo(memo);
		materialDao.updatePurchaseOrder(purchaseOrder);
		if (StringUtils.isNotEmpty(memo))
		{
			MessageRecord mr = new MessageRecord();
			mr.setMessage_id(commonDao.getNewId("max_message_id"));
			mr.setMessage_type("M");
			mr.setMessage_content("采购订单有新的状态已变更，变更内容："+memo);
			mr.setSend_emp("");
			mr.setWechat_no("18511835076");
//			mr.setWechat_no("18511835076|27941511|13683678318|liu.shuchun|mushroom4149|13811958233|13811680665");
			mr.setReceive_emp("张静");
			mr.setOccur_time(new Timestamp(new Date().getTime()));
			mr.setStatus("2");
			messageDao.saveMessageRecord(mr);
		}
	}
	//上传附件
	public void updatePurchaseOrder(Integer orderId,String fileName)
	{
		PurchaseOrder purchaseOrder = materialDao.getPurchaseOrder(orderId);
		purchaseOrder.setFile_name(fileName);
		materialDao.updatePurchaseOrder(purchaseOrder);
	}
	public void canclePurchaseOrder(Integer reqId)
	{
		PurchaseReq req = materialDao.getPurchaseReq(reqId);
		String empCode = req.getReq_emp();
		String empName = req.getReq_emp_name();
		req.setIs_save("0");
		req.setDept_confirm_flag("0");
		//供货商信息置为空
		List<PurchaseReqDetail> reqDetailList = materialDao.getPurchaseReqDetailByReqId(reqId);
		for (PurchaseReqDetail purchaseReqDetail : reqDetailList)
		{
			purchaseReqDetail.setAgency_code("");
			purchaseReqDetail.setAgency_name("");
			materialDao.updatePurchaseReqDetail(purchaseReqDetail);
		}
		//采购申请单回到起始状态
		materialDao.updatePurchaseReq(req);
		List<PurchaseOrder> orderList = materialDao.getPurchaseOrderByReqId(reqId);
		for (PurchaseOrder purchaseOrder : orderList)
		{
			//删除采购订单和订单明细
			materialDao.delPurchaseOrder(purchaseOrder.getOrder_id());
			materialDao.delPurchaseOrderDetailById(purchaseOrder.getOrder_id());
		}
		MessageRecord mr = new MessageRecord();
		mr.setMessage_id(commonDao.getNewId("max_message_id"));
		//申请人实体
		XtEmployee employee = zdDao.getEmployee(empCode);
		mr.setMessage_type("M");
		mr.setMessage_content("耗材申请已撤销");
		mr.setSend_emp(empName);
		mr.setWechat_no(employee.getContact_weichat_no());
		mr.setWechat_no("18511835076");
//		mr.setWechat_no("18511835076|27941511|13683678318|liu.shuchun|mushroom4149|13811958233|13811680665");
		mr.setReceive_emp(employee.getName());
		mr.setOccur_time(new Timestamp(new Date().getTime()));
		mr.setStatus("2");
		messageDao.saveMessageRecord(mr);
	}
	//采购订单明细
	public List<Object[]> getPurchaseOrderDetailByCode(Integer orderId)
	{
		return materialDao.getPurchaseOrderDetailByCode(orderId);
	}
	public void savePurchaseOrderDetail(PurchaseOrderDetail prc)
	{
		materialDao.savePurchaseOrderDetail(prc);
	}
	
	public void updatePurchaseOrderDetail(PurchaseOrderDetail prc)
	{
		materialDao.updatePurchaseOrderDetail(prc);
	}

	public void delPurchaseOrderDetail(PurchaseOrderDetail prc)
	{
		materialDao.delPurchaseOrderDetail(prc);
	}
	//------------------------------------------------订单入库----------------------------------------------------------
	@SuppressWarnings("unchecked")
	public PageBean getInStockPage(int pageSize,int pageNo,Map<String, String> map)
	{
		return materialDao.getInStockPage(pageSize, pageNo,map);
	}
	public void saveInStock(Integer inId,String empCode,String empName)
	{
		materialDao.confirmInStock(inId,empCode,empName);
	}
	public void updateInStock(InStock pr)
	{
		materialDao.updateInStock(pr);
	}
	public void delInStock(Integer inId)
	{
		materialDao.delInStock(inId);
		materialDao.delInStockDetailById(inId);
		materialDao.delInStockQuestionById(inId);
		materialDao.delInStockDeviceById(inId);
	}
	//订单入库明细
	public List<Object[]> getInStockDetailByCode(Integer inId)
	{
		return materialDao.getInStockDetailByCode(inId);
	}
	public void saveInStockDetail(InStockDetail prc)
	{
		materialDao.saveInStockDetail(prc);
	}
	public void updateInStockDetail(InStockDetail prc)
	{
		materialDao.updateInStockDetail(prc);
	}
	public void delInStockDetail(InStockDetail prc)
	{
		Integer inId = prc.getIn_id();
		materialDao.delInStockDetail(prc);
		//如果是最后一条细目，那么将主数据一并删除
		List<InStockDetail> list = materialDao.getInStockDetailDetailByInId(inId);
		if (list.isEmpty()||list.size()==0)
		{
			materialDao.delInStock(inId);
		}
	}
	//订单入库问题记录
	public List<Object[]> getInStockQuestionByCode(Integer inId)
	{
		return materialDao.getInStockQuestionByCode(inId);
	}
	public void saveInStockQuestion(InStockQuestion prc)
	{
		InStockDetail isd = new InStockDetail();
		isd.setIn_id(prc.getIn_id());
		isd.setS_id(prc.getS_id());
		InStockDetail detail = materialDao.getInStockDetailDetailByInId(isd);
		prc.setKind(detail.getKind());
		prc.setName(detail.getName());
		prc.setSpec(detail.getSpec());
		prc.setUnit(detail.getUnit());
		materialDao.saveInStockQuestion(prc);
	}
	public void updateInStockQuestion(InStockQuestion prc)
	{
		materialDao.saveInStockQuestion(prc);
	}
	public void delInStockQuestion(InStockQuestion prc)
	{
		materialDao.delInStockQuestion(prc);
	}
	//设备
	public List<Object[]> getInStockDeviceByCode(Integer inId,Integer sId)
	{
		return materialDao.getInStockDeviceByCode(inId,sId);
	}
	public void saveInStockDevice(InStockDevice prc)
	{   
		InStockDetail isd = new InStockDetail();
		isd.setIn_id(prc.getIn_id());
		isd.setS_id(prc.getS_id());
		InStockDetail detail = materialDao.getInStockDetailDetailByInId(isd);
		prc.setKind(detail.getKind());
		prc.setName(detail.getName());
		prc.setSpec(detail.getSpec());
		prc.setAmount(1);
		prc.setUnit(detail.getUnit());
		materialDao.saveInStockDevice(prc);
	}
	public void updateInStockDevice(InStockDevice prc)
	{
		materialDao.saveInStockDevice(prc);
	}
	public void delInStockDevice(InStockDevice prc)
	{
		materialDao.delInStockDevice(prc);
	}
	//------------------------------------------------销售订单----------------------------------------------------------
	@SuppressWarnings("unchecked")
	public PageBean getSaleOrderPage(int pageSize,int pageNo,Map<String, String> map)
	{
		return materialDao.getSaleOrderPage(pageSize, pageNo,map);
	}
	//根据产品列表生成销售订单
	public Integer createSaleOrder(Integer supplierId,Integer sorderId,String empCode,String empName){
		BigDecimal money = new BigDecimal("0.00");
		Timestamp timestamp = new Timestamp(new Date().getTime());
		if (sorderId==-1)
		{
			SaleOrder so = new SaleOrder();
			String sNo= commonDao.getNewDateId("max_m_sale_order_id", "yyyyMMdd", 4);
			so.setSorder_no(sNo);
			
			so.setAgency_code("");
			so.setAgency_name("");
			so.setFinal_agency("");
			so.setAddress("");
			so.setRelationship("");
			so.setTel("");
			so.setOrder_emp(empCode);
			so.setOrder_emp_name(empName);
			so.setOrder_time(timestamp);
			
			so.setIs_save("0");//初始状态
			so.setFinish_flag("0");//未完成
			
			so.setInvoice_status("0");//发票类型
			so.setInvoice_info("");//发票提醒信息
			
			so.setInvoice_money(money);//发票金额
			
			so.setTotal_money(money);//单据总金额
			so.setRemain_money(money);//剩余金额
			so.setRemit_money(money);
			so.setUn_remit_money(money);
			so.setRemit_memo("");
			so.setBill_type("");
			so.setBill_type_name("");
			so.setInvoice_name("");
			so.setContent_detail("");
			so.setMemo("");
			materialDao.saveSaleOrder(so);
			sorderId= so.getSorder_id();
		}
		int newId = sorderId;
		Supplier supplier = zdDao.getSupplierInfo(supplierId);
		SaleOrderDetail sod = new SaleOrderDetail();
		sod.setSorder_id(newId);
		sod.setS_id(supplier.getId());
		sod.setKind(supplier.getKind());
		sod.setName(supplier.getName());
		sod.setAlias(supplier.getAlias());
		sod.setSpec(supplier.getSpec());
		sod.setAmount(0);
		sod.setRemain_amount(0);
		sod.setFinish_flag("0");
		sod.setUnit(supplier.getUnit());
		sod.setPrice(money);
		sod.setMoney(money);
		sod.setOrder_time(timestamp);
		sod.setMemo("");
		materialDao.saveSaleOrderDetail(sod);
		return sorderId;
	}
	
	public void updateSaleOrder(SaleOrder so)
	{
		Integer sorderId = so.getSorder_id();
		String agencyCode = so.getAgency_code();
		SaleOrder saleOrder = materialDao.getSaleOrder(sorderId);
		if (StringUtils.isNotEmpty(agencyCode))
		{
			CAgency agency = zdDao.getAgencyInfo(agencyCode);
			if (null!=agency.getBill_type())
			{
				saleOrder.setBill_type(agency.getBill_type());
				if ("0".equals(agency.getBill_type()))
				{
					saleOrder.setBill_type_name("普票");
				}
				if ("1".equals(agency.getBill_type()))
				{
					saleOrder.setBill_type_name("专票");
				}
			}
			saleOrder.setAgency_code(agencyCode);
			saleOrder.setAgency_name(agency.getBill_name());
			CAgencyAddress agencyAddress = zdDao.getCAgencyAddress(agencyCode, so.getSerial_id());
			saleOrder.setFinal_agency(agencyAddress.getHosp_name());
			saleOrder.setAddress(agencyAddress.getAddress());
			saleOrder.setRelationship(agencyAddress.getRelationship());
			saleOrder.setTel(agencyAddress.getTel());
			saleOrder.setMemo(agencyAddress.getMemo());
		}
		if (StringUtils.isNotEmpty(so.getInvoice_status()))
		{
			String status = so.getInvoice_status();
			saleOrder.setInvoice_status(status);
			saleOrder.setInvoice_name(so.getInvoice_name());
			if ("4".equals(status))
			{
				saleOrder.setRemain_money(new BigDecimal("0.00"));//不开具发票
			}
		}
		if (StringUtils.isNotEmpty(so.getRemit_memo()))
		{
			saleOrder.setRemit_money(saleOrder.getRemit_money().add(so.getRemit_money()));
			saleOrder.setUn_remit_money(saleOrder.getUn_remit_money().subtract(so.getRemit_money()));
			saleOrder.setRemit_memo(so.getRemit_memo());
		}
		materialDao.updateSaleOrder(saleOrder);
		//查询当前买方的最后一次单价  更新当前订单的价格为最后单价
		List<SaleOrderDetail> details = materialDao.getSaleOrderDetailBySorderId(sorderId);
		for (SaleOrderDetail saleOrderDetail : details)
		{
			Integer sId = saleOrderDetail.getS_id();
			BigDecimal price = (BigDecimal)materialDao.getPrice(agencyCode, sId);
			if (null != price)
			{
				saleOrderDetail.setPrice(price);
				materialDao.updateSaleOrderDetail(saleOrderDetail);
			}
		}
	}
	public void confirmSaleOrder(Integer sorderId)
	{ 
		List<SaleOrderDetail> list = materialDao.getSaleOrderDetailBySorderId(sorderId);
		BigDecimal totalMoney=new BigDecimal("0.00");
		String contentDetail = "";
		for (SaleOrderDetail saleOrderDetail : list)
		{
			totalMoney = totalMoney.add(saleOrderDetail.getMoney());
			contentDetail+=saleOrderDetail.getAlias()+"-"+saleOrderDetail.getAmount()+"|";
		}
		SaleOrder saleOrder = materialDao.getSaleOrder(sorderId);
		saleOrder.setIs_save("1");
		saleOrder.setTotal_money(totalMoney);//计算发票总金额
		saleOrder.setRemain_money(totalMoney);//发票剩余金额
		saleOrder.setUn_remit_money(totalMoney);//未回款金额
		saleOrder.setContent_detail(contentDetail);//发货明细
		materialDao.updateSaleOrder(saleOrder);
	}
	public IContext initSaleOrderWord(Integer sorderId,IContext context,IXDocReport report){
		SaleOrder saleOrder = materialDao.getSaleOrder(sorderId);
		String agencyCode = saleOrder.getAgency_code();
		CAgency agency = zdDao.getAgencyInfo(agencyCode);
		List<SaleOrderDetail> saleOrderDetailList = materialDao.getSaleOrderDetailBySorderId(sorderId);
		
        context.put("s", saleOrder);
        context.put("a", agency);
        
		List<Report> list = new ArrayList<Report>();
		int sNo=0;
		for (SaleOrderDetail d : saleOrderDetailList)
		{
        	 list.add(new Report(d.getName(),++sNo,d.getSpec(),d.getUnit(),d.getAmount(),d.getPrice(),d.getMoney()));
		}
        context.put("r",list);
        FieldsMetadata metadata = new FieldsMetadata();
        metadata.addFieldAsList("r.productName");
        metadata.addFieldAsList("r.pSpec");
        metadata.addFieldAsList("r.pUnit");
        metadata.addFieldAsList("r.pAmount");
        metadata.addFieldAsList("r.pPrice");
        metadata.addFieldAsList("r.pMoney");
        
        report.setFieldsMetadata(metadata);
        return context;
	}
	public void saveResponseInvoice(Invoice invoice)
	{
		int sorderId = invoice.getSorder_id();
		BigDecimal invoiceMoney = invoice.getMoney();
		SaleOrder saleOrder = materialDao.getSaleOrder(sorderId);
		
		String agencyCode = saleOrder.getAgency_code();
		String agencyName = saleOrder.getAgency_name();
		BigDecimal remainMoney = saleOrder.getRemain_money().subtract(invoiceMoney);
		saleOrder.setRemain_money(remainMoney);
		saleOrder.setInvoice_money(invoiceMoney);//录入的发票金额
		materialDao.updateSaleOrder(saleOrder);
		
		invoice.setAgency_code(agencyCode);
		invoice.setAgency_name(agencyName);
		invoice.setOccur_time(new Timestamp(new Date().getTime()));
		materialDao.saveInvoice(invoice);
	}
	public void delSaleOrder(Integer sorderId)
	{
		materialDao.delSaleOrder(sorderId);
		materialDao.delSaleOrderDetailById(sorderId);
	}
	public void cancleSaleOrder(Integer sorderId)
	{
		SaleOrder saleOrder = materialDao.getSaleOrder(sorderId);
		if ("2".equals(saleOrder.getIs_save()))
		{
			log.info("已经确认，不能撤销！");
			throw new RuntimeException("已经确认，不能撤销！");
		}
		saleOrder.setIs_save("0");
		//销售订单回到起始状态
		materialDao.updateSaleOrder(saleOrder);
		
		ShipReq srd = materialDao.getShipReqBySorderId(sorderId);
		if (null!=srd)
		{
			Integer shipId = srd.getShip_id();
			if (null!=shipId)
			{
				materialDao.delShipReq(shipId);
				materialDao.delShipReqDetailById(shipId);
			}
		}
	}
	//销售订单明细
	public List<Object[]> getSaleOrderDetailByCode(Integer sorderId,String isSave)
	{
		return materialDao.getSaleOrderDetailByCode(sorderId,isSave);
	}
	public void saveSaleOrderDetail(SaleOrderDetail sod)
	{
		materialDao.saveSaleOrderDetail(sod);
	}
	public void updateSaleOrderDetail(SaleOrderDetail sod)
	{
		
		Integer amount = sod.getAmount();
		BigDecimal price = sod.getPrice();
		SaleOrderDetail detail = materialDao.getSaleOrderDetailBySorderId(sod);
		if (null != amount  && amount != 0)
		{
			detail.setAmount(amount);
			detail.setRemain_amount(amount);
			detail.setPrice(price);
			detail.setMoney(price.multiply(new BigDecimal(amount)));
		}
		materialDao.updateSaleOrderDetail(detail);
	}
	public void delSaleOrderDetail(SaleOrderDetail sod)
	{
		
		Integer sorderId = sod.getSorder_id();
		materialDao.delSaleOrderDetail(sod);
		//如果是最后一条细目，那么将主数据一并删除
		List<SaleOrderDetail> list = materialDao.getSaleOrderDetailBySorderId(sorderId);
		if (list.isEmpty()||list.size()==0)
		{
			materialDao.delSaleOrder(sorderId);
		}
	}
	//------------------------------------------------发货申请----------------------------------------------------------
	public Integer createShipReq(Integer shipId,Integer sorderId,String empCode,String empName){
		SaleOrder order= materialDao.getSaleOrder(sorderId);
		Timestamp timestamp = new Timestamp(new Date().getTime());
		ShipReq sr = new ShipReq();
		String shipNo= commonDao.getNewDateId("max_m_ship_id", "yyyyMMdd", 4);
		sr.setShip_no(shipNo);
		sr.setShip_emp(empCode);
		sr.setShip_emp_name(empName);
		sr.setOccur_time(timestamp);
		sr.setIs_save("T");
		sr.setAgency_code(order.getAgency_code());
		sr.setAgency_name(order.getAgency_name());
		sr.setFinal_agency(order.getFinal_agency());
		sr.setAddress(order.getAddress());
		sr.setRelationship(order.getRelationship());
		sr.setTel(order.getTel());
		sr.setSorder_id(sorderId);//发货申请关联对应的销售订单
		sr.setAttachment("");
		sr.setReceipt_file("");
		sr.setFeed_back("");
		sr.setFeed_flag("0");//未设置物流信息反馈
		sr.setExpress_flag("0");//未设置物流公司
		
		sr.setMemo(order.getMemo());
		materialDao.saveShipReq(sr);
		
		order.setIs_save("T");//销售订单临时占用
		materialDao.updateSaleOrder(order);
		shipId= sr.getShip_id();
		int newId = shipId;
		
		List<SaleOrderDetail> orderList = materialDao.getSaleOrderDetailBySorderId(sorderId);
		for (SaleOrderDetail orderDetail : orderList)
		{
			if (!"2".equals(orderDetail.getFinish_flag()))
			{
				ShipReqDetail detail = new ShipReqDetail();
				detail.setShip_id(newId);
				detail.setS_id(orderDetail.getS_id());
				detail.setKind(orderDetail.getKind());
				detail.setName(orderDetail.getName());
				detail.setAlias(orderDetail.getAlias());
				detail.setSpec(orderDetail.getSpec());
				detail.setLot_no("");
				detail.setOrder_amount(orderDetail.getAmount());
				detail.setAmount(orderDetail.getAmount());
				detail.setUnit(orderDetail.getUnit());
				detail.setPrice(orderDetail.getPrice());
				detail.setMoney(orderDetail.getMoney());
				detail.setMemo("");
				materialDao.saveShipReqDetail(detail);
			}
		}
		return shipId;
	}
	public IContext initShipReqWord(Integer shipId,IContext context,IXDocReport report){
		ShipReq shipReq = materialDao.getShipReq(shipId);
		String agencyCode = shipReq.getAgency_code();
		CAgency agency = zdDao.getAgencyInfo(agencyCode);
		List<ShipReqDetail> shipReqDetails = materialDao.getShipReqDetailByShipId(shipId);
		
        context.put("s", shipReq);
        context.put("a", agency);
        
		List<Report> list = new ArrayList<Report>();
		int sNo=0;
		for (ShipReqDetail d : shipReqDetails)
		{
        	 list.add(new Report(d.getName(),++sNo,d.getSpec(),d.getUnit(),d.getAmount()));
		}
        context.put("r",list);
        FieldsMetadata metadata = new FieldsMetadata();
        metadata.addFieldAsList("r.productName");
        metadata.addFieldAsList("r.sNo");
        metadata.addFieldAsList("r.pSpec");
        metadata.addFieldAsList("r.pUnit");
        metadata.addFieldAsList("r.pAmount");
        
        report.setFieldsMetadata(metadata);
        return context;
	}
	@SuppressWarnings("unchecked")
	public PageBean getShipReqPage(int pageSize,int pageNo,Map<String, String> map)
	{
		return materialDao.getShipReqPage(pageSize, pageNo,map);
	}
	public void saveShipReq(Integer shipId,String empCode,String empName)
	{
		materialDao.createOutStock(shipId, empCode, empName);
	}
	public void saveExpress(ShipReq sr){
		String expressFlag = sr.getExpress_flag();
		if (StringUtils.isNotEmpty(expressFlag))
		{
			ShipReq shipReq = materialDao.getShipReq(sr.getShip_id());
			shipReq.setExpress_flag(expressFlag);
			materialDao.updateShipReq(shipReq);
		}
	}
	public void updateShipReq(ShipReq sr)
	{
		String memo = sr.getMemo();
		String feedBack = sr.getFeed_back();
		String address = sr.getAddress();
		if (StringUtils.isNotEmpty(address)||StringUtils.isNotEmpty(feedBack))
		{
			ShipReq shipReq = materialDao.getShipReq(sr.getShip_id());
			String content="";
			String sendEmp="";
			String wechatNo="";
			String reciveEmp = "";
			if (StringUtils.isNotEmpty(address))
			{
				shipReq.setAddress(address);
				shipReq.setRelationship(sr.getRelationship());
				shipReq.setTel(sr.getTel());
				shipReq.setMemo(memo);
				content = memo;
				sendEmp = "张静";
				reciveEmp = "王清梅";
				wechatNo = "13552831436";
			}
			if (StringUtils.isNotEmpty(feedBack))
			{
				String messageContent = shipReq.getMessage_content();
				shipReq.setFeed_back(feedBack);
				shipReq.setFeed_flag("1");//签收完成
				content = messageContent+"\r\n"+"物流批号："+feedBack+"\r\n"+"出库时间："+shipReq.getShip_time();
				sendEmp = "王清梅";
				reciveEmp = "张静";
				wechatNo = "mushroom4149";
			}
			materialDao.updateShipReq(shipReq);
			if (StringUtils.isNotEmpty(content))
			{
				MessageRecord mr = new MessageRecord();
				mr.setMessage_id(commonDao.getNewId("max_message_id"));
				mr.setMessage_type("M");
				mr.setMessage_content(content);
				mr.setSend_emp(sendEmp);
				mr.setWechat_no("18511835076|"+wechatNo);
				mr.setReceive_emp(reciveEmp);
				mr.setOccur_time(new Timestamp(new Date().getTime()));
				mr.setStatus("2");
				messageDao.saveMessageRecord(mr);
			}
		}
	}
	public void updateShipReq(Integer shipId,String filePath)
	{
		ShipReq shipReq = materialDao.getShipReq(shipId);
		shipReq.setAttachment(filePath);
		materialDao.updateShipReq(shipReq);
	}
	//上传物流信息
	public void updateOutStock(Integer shipId,String fileName)
	{
		if (StringUtils.isNotEmpty(fileName))
		{
			ShipReq shipReq = materialDao.getShipReq(shipId);
			String agencyName = shipReq.getAgency_name();
			shipReq.setReceipt_file(fileName);
			materialDao.updateShipReq(shipReq);
			
			MessageRecord mr = new MessageRecord();
			mr.setMessage_id(commonDao.getNewId("max_message_id"));
			mr.setMessage_type("M");
			mr.setMessage_content("客户"+agencyName+"上传了签收单，请打开电脑浏览器进行查看");
			mr.setSend_emp("");
			mr.setWechat_no("18511835076|mushroom4149");
			mr.setReceive_emp("张静");
			mr.setOccur_time(new Timestamp(new Date().getTime()));
			mr.setStatus("2");
			messageDao.saveMessageRecord(mr);
		}
	}
	public List<Object[]> getShipReqDetailByCode(Integer shipId)
	{
		return materialDao.getShipReqDetailByCode(shipId);
	}
	public void saveShipReqDetail(ShipReqDetail srd)
	{
		materialDao.saveShipReqDetail(srd);
	}
	//更新发货单数量和金额
	public void updateShipReqDetail(ShipReqDetail srd)
	{
		Integer outAmount = srd.getAmount();
		ShipReqDetail detail = materialDao.getShipReqDetailByShipId(srd);
		detail.setAmount(outAmount);
		detail.setMoney(detail.getPrice().multiply(new BigDecimal(outAmount)));
		materialDao.updateShipReqDetail(detail);
	}
	public void delShipReqDetail(ShipReqDetail srd)
	{
		Integer shipId = srd.getShip_id();
		materialDao.delShipReqDetail(srd);
		//如果是最后一条细目，那么将主数据一并删除
		List<ShipReqDetail> list = materialDao.getShipReqDetailByShipId(shipId);
		if (list.isEmpty()||list.size()==0)
		{
			ShipReq shipReq = materialDao.getShipReq(shipId);
			SaleOrder saleOrder = materialDao.getSaleOrder(shipReq.getSorder_id());
			saleOrder.setIs_save("1");
			materialDao.updateSaleOrder(saleOrder);
			materialDao.delShipReq(shipId);
			materialDao.delShipPdfByShipId(shipId);
		}
	}
	//更新出库批号
	public void saveShipReqLotNo(ShipReqDetail srd)
	{
		String lotNo = srd.getLot_no();
		ShipReqDetail detail = materialDao.getShipReqDetailByShipId(srd);
		if (StringUtils.isNotEmpty(lotNo))
		{
			detail.setLot_no(lotNo);
		}
		materialDao.updateShipReqDetail(detail);
	}
	//正式出库 扣减库存 
	public void confirmOutStock(Integer shipId,String empCode,String empName)
	{
		Timestamp timestamp = new Timestamp(new Date().getTime());
		ShipReq req = materialDao.getShipReq(shipId);
		req.setShip_time(timestamp);//出库时间
		req.setIs_save("2");//已出库
		materialDao.updateShipReq(req);
		//开始扣减库存
		List<ShipReqDetail> shipReqDetails = materialDao.getShipReqDetailByShipId(shipId);
		for (ShipReqDetail detail : shipReqDetails)
		{
			Integer sId = detail.getS_id();
			Integer amount = detail.getAmount();
			detail.setShip_time(timestamp);
			materialDao.updateShipReqDetail(detail);
			Stock stock = materialDao.getStockById(sId);
			stock.setAmount(stock.getAmount()-amount);
			materialDao.updateStock(stock);
		}
	}
	public List<Object[]> getInvoiceByCode(Integer sorderId)
	{
		return materialDao.getInvoiceByCode(sorderId);
	}
	//------------------------------------------------库存管理----------------------------------------------------------
	@SuppressWarnings("unchecked")
	public PageBean getStockPage(int pageSize,int pageNo,Map<String, String> map)
	{
		return materialDao.getStockPage(pageSize, pageNo,map);
	}
	public void saveStock(Stock po)
	{
		materialDao.saveStock(po);
	}
	public void updateStock(Stock pr)
	{
		materialDao.updateStock(pr);
	}
	public void delStock(Integer stockId)
	{
		materialDao.delStock(stockId);
	}
}