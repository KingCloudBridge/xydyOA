package dao;

import java.util.List;
import java.util.Map;

import org.hibernate.Session;

import product.CPBom;
import product.CPDeviceOrder;
import product.CPDeviceOrderDetail;
import product.CPPart;
import product.CPPartSupplier;
import product.CPPurchaseApply;
import product.CPPurchaseApplyDetail;
import product.CPStockVoucher;
import product.CPStockVoucherDetail;
import product.CPSupplier;
import util.PageBean;

public interface ProductDao {
	// ========== 原有零件相关 ==========
	PageBean getCPPartList(int limit, int start);
	void saveOrUpdateCPPart(CPPart entity);
	void delCPPartById(Integer partId);
	PageBean getCPPartList(int pageSize, int pageNo, Map<String, String> param);

	// ========== 原有BOM相关 ==========
	void saveOrUpdateCPBom(CPBom entity);
	void delCPBomById(Integer bomId);
	PageBean getCPBomList(final int pageSize, final int pageNo, final Map<String, String> map);

	// ========== 新增 供应商 方法（和上面风格完全一致） ==========
	PageBean getCPSupplierList(int pageSize, int pageNo, Map<String, String> param);
	void saveOrUpdateCPSupplier(CPSupplier entity);
	void delCPSupplierById(Integer supplierId);
	
	PageBean getCPPartSupplierList(int pageSize, int pageNo, Map<String, String> param);
	void saveOrUpdateCPPartSupplier(CPPartSupplier entity);
	void delCPPartSupplierById(Integer psId);
	
	// ===================== 采购申请主表 =====================
	PageBean getCPPurchaseApplyList(int pageSize, int pageNo, Map<String, String> param);
	void saveOrUpdateCPPurchaseApply(String operType, CPPurchaseApply main, List<CPPurchaseApplyDetail> detailList);
	void delCPPurchaseApplyById(Integer applyId);

	// ===================== 采购申请明细 =====================
	List<CPPurchaseApplyDetail> getCPPurchaseApplyDetailByApplyId(Integer applyId);
	void delCPPurchaseApplyDetailById(Integer detailId);

    PageBean approveCPPurchaseApply(final Integer applyId,final String approveEmpCode);
	//零件入库主表分页查询
	PageBean getCPStockVoucherInList(int limit, int start, Map<String,String> paramMap);
	//根据voucher_in_id查询入库明细
	PageBean getCPStockVoucherDetailInList(int limit, int start, Map<String,String> paramMap);
	// 根据入库单ID删除明细
	void delCPStockVoucherDetailInByVoucherId(Integer voucherId);
	// 根据入库单ID删除主表
	void delCPStockVoucherInById(Integer voucherId);
	
	// ===================== 库存台账 =====================
	PageBean getCPStockAcctDetailList(int pageSize, int pageNo, Map<String, String> paramMap);
	
	// ===================== 零件出入库流水 =====================
	PageBean getCPStockAcctFlowList(int pageSize, int pageNo, Map<String, String> paramMap);
	// ===================== 入库单审核 =====================
    PageBean confirmCPStockVoucherIn(Integer voucherId, String confirmEmp);
 // ===================== 设备整机出库单 =====================
    PageBean getCPDeviceOrderList(int pageSize, int pageNo, Map<String, String> paramMap);
    PageBean getCPDeviceOrderDetailList(int pageSize, int pageNo, Map<String, String> paramMap);
    void saveCPDeviceOrder(String operType, CPDeviceOrder main, List<CPDeviceOrderDetail> detailList);
    void delCPDeviceOrderById(Integer orderId);
    void delCPDeviceOrderDetailByOrderId(Integer orderId);
    PageBean confirmCPDeviceOrder(Integer orderId, String confirmEmp);
    List<CPBom> getBomByProductCode(String productCode);
    
 // ==================== 零件出库单 ====================
    void saveCPStockVoucherOut(String operType, CPStockVoucher main, List<CPStockVoucherDetail> detailList);
    void delCPStockVoucherOutById(Integer voucherId);
    void delCPStockVoucherDetailOutByVoucherId(Integer voucherId);
 // ==================== 审核出库单 ====================
    PageBean confirmCPStockVoucherOut(Integer voucherId, String confirmEmp);
 // ==================== 查询零件库存 ====================
    Integer getPartStock(Integer partId);
 // ==================== 生成采购申请单号 ====================
    String generatePurchaseApplyNo();
    // 保存供应商并返回ID
    Integer saveCPSupplierAndGetId(CPSupplier supplier);
    
    void saveCPStockVoucherIn(String operType, CPStockVoucher main, List<CPStockVoucherDetail> detailList);
 // ==================== 根据零件ID查询库存中的序列号 ====================
    List<String> getSnCodeByPartId(Integer partId);
    PageBean getCPStockVoucherOutList(int limit, int start, Map<String, String> paramMap);
 // ==================== 根据产品编码和版本号获取BOM中所有零件ID ====================
    List<Integer> getCPBomPartIdsByProductCodeAndVersion(String productCode, String bomVersion);
}


