package service;

import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;

import com.alibaba.fastjson.JSONObject;

import medicine.YhDruginfo;
import project.MessageRecord;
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
import dao.CassetteDao;
import dao.CommonDao;
import dao.FinancialDao;
import dao.MessageDao;
import financial.FYRemitClaim;
public class CassetteServiceImp implements CassetteService
{
	private CassetteDao cassetteDao;

	public CassetteDao getCassetteDao()
	{
		return cassetteDao;
	}

	public void setCassetteDao(CassetteDao cassetteDao)
	{
		this.cassetteDao = cassetteDao;
	}



	/**
	 * Tab
	 * 1.订单处理
	 * 2.药盒装配
	 */
	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getCasOrderInfoList(int pageSize, int pageNo,Map<String,String> map)
	{
		return this.cassetteDao.getCasOrderInfoList(pageSize, pageNo,map);
	}
	//保存药盒订单
	@Override
	public boolean saveCassetteOrderInfo(CassetteOrderInfo casordinfo)
	{
		boolean aa = this.cassetteDao.saveCassetteOrderInfo(casordinfo);
		return aa;
	}
	@Override
	public boolean saveCassetteOrderDetail(CassetteOrderDetail cod)
	{
		return this.cassetteDao.saveCassetteOrderDetail(cod);
	}
	
	@Override
	public boolean updateCassetteOrderInfo(CassetteOrderInfo cassetteOrderInfo)
	{
		return this.cassetteDao.updateCassetteOrderInfo(cassetteOrderInfo);
	}
	@Override
	public boolean delCassetteOrderInfo(CassetteOrderInfo cassetteOrderInfo)
	{
		return this.cassetteDao.delCassetteOrderInfo(cassetteOrderInfo);
		
	}
	public boolean saveExcel(CassetteOrderDetail cod)
	{
		return this.cassetteDao.saveExcel(cod);
	}
	public boolean saveAsmExcel(YhCassetteAssembleDetail cad)
	{
		return this.cassetteDao.saveAsmExcel(cad);
	}
	//药盒订单明细
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getCassetteOrderDetail(int pageSize, int pageNo,String id)
	{
		return this.cassetteDao.getCassetteOrderDetail(pageSize,pageNo,id);
	}
	
	public boolean updateCassetteOrderDetail(CassetteOrderDetail cod){
		return this.cassetteDao.updateCassetteOrderDetail(cod);
	}
	
	@Override
	public CassetteOrderInfo getCasOrderDetailByOrderNo(String orderNo)
	{
		return this.cassetteDao.getCasOrderDetailByOrderNo(orderNo);
	}
	
	@Override
	public boolean addCassetteOrderDetail(CassetteOrderDetail cod)
	{
		return this.cassetteDao.addCassetteOrderDetail(cod);
		
	}
	
	@Override
	public boolean delCassetteOrderDetail(CassetteOrderDetail cod)
	{
		return this.cassetteDao.delCassetteOrderDetail(cod);
	}
	
	@SuppressWarnings("unchecked")
	public PageBean confirmCassetteOrderInfo(int reqId, String empId)
	{
		return this.cassetteDao.confirmCassetteOrderInfo(reqId,empId);
	}
	@SuppressWarnings("unchecked")
	@Override
	public PageBean cancleOrder(int reqId, String empId)
	{
		return this.cassetteDao.cancleOrder(reqId,empId);
	}
	@SuppressWarnings("unchecked")
	public PageBean cancleDetail(int reqId,String id)
	{
		return this.cassetteDao.cancleDetail(reqId,id);
	}
	//装配单取消审核
	@SuppressWarnings("unchecked")
	@Override
	public PageBean disConfirm(int asmId, String empId)
	{
		return this.cassetteDao.disConfirm(asmId,empId);
	}
	@SuppressWarnings("unchecked")
	@Override
	public PageBean confirmAssemble(int reqId, String empId)
	{
		return this.cassetteDao.confirmAssemble(reqId,empId);
	}
	@SuppressWarnings("unchecked")
	@Override
	public PageBean checkCassetteOrderDetail(String code, String id)
	{
		
		return this.cassetteDao.checkCassetteOrderDetail(code,id);
	}
	
	/**
	 * 药盒装配单详情
	 */
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getCassetteAssembleInfo(int pageSize, int pageNo,Map<String,String> map)
	{
		return this.cassetteDao.getCassetteAssembleInfo(pageSize,pageNo,map);
	}
	/**
	 * 药盒装配单明细
	 */
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getCassetteAssembleDetail(int pageSize, int pageNo, String id)
	{
		return this.cassetteDao.getCassetteAssembleDetail(pageSize,pageNo,id);
	}
	/**
	 * 保存药盒装配单详情
	 */
	@Override
	public boolean saveCassetteAssembleInfo(YhCassetteAssembleInfo ycai)
	{
		return this.cassetteDao.saveCassetteAssembleInfo(ycai);
		
	}

	@Override
	public List<Integer> getCasOrderDetail(Integer reqId)
	{
		return this.cassetteDao.getCasOrderDetail(reqId);
	}
	@Override
	public List<Integer> getCassetteOrderDetailItemId(Integer reqId)
	{
		return this.cassetteDao.getCassetteOrderDetailItemId(reqId);
	}
	
	@Override
	public CassetteOrderDetail getCasOrderDetailById(Integer reqId, Integer ItemId)
	{
		return this.cassetteDao.getCasOrderDetailById(reqId,ItemId);
	}
	
	@Override
	public YhDruginfo getDrugInfoByCode(String drugCode)
	{
		return this.cassetteDao.getDrugInfoByCode(drugCode);
	}
	
	@Override
	public boolean saveCassetteAssembleDetail(YhCassetteAssembleDetail ycad)
	{
		return this.cassetteDao.saveCassetteAssembleDetail(ycad);
	}

	@Override
	public boolean delCasAsmInfo(YhCassetteAssembleInfo ycai)
	{
		return this.cassetteDao.delCasAsmInfo(ycai);
	}
	@Override
	public List<Integer> getCasAsmDetailSize(Integer id)
	{
		return this.cassetteDao.getCasAsmDetailSize(id);
	}
	
	@Override
	public YhCassetteAssembleDetail getCasAsmByItemId(Integer asmId, Integer itemId)
	{
		return this.cassetteDao.getCasAsmByItemId(asmId,itemId);
	}
	@Override
	 public boolean updateAsmDetail(YhCassetteAssembleDetail ycad){
		return this.cassetteDao.updateAsmDetail(ycad);
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getCheckOrderDetail(String id)
	{
		return this.cassetteDao.getCheckOrderDetail(id);
	}
	
	
	@Override
	public List<Object[]> getexportExcelAssemble(
			String id)
	{
		return cassetteDao.getexportExcelAssemble(id);
	}
	@Override
	public List<Object[]> getExportCasExcelOrder(
			String id)
	{
		return cassetteDao.getExportCasExcelOrder(id);
	}
	
	
	@Override
	public List<Object[]> getexportExcelOrder(
			String id)
	{
		return cassetteDao.getexportExcelOrder(id);
	}

	/**
	 * Arron
	 * 1.零件出库
	 * 2.零件入库
	 */
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getYhPartVoucherIn(int pageSize, int pageNo,
			Map<String, String> map) {
		return this.cassetteDao.getYhPartVoucherIn(pageSize,pageNo,map);
	}

	@Override
	public boolean saveYhPartVoucherIn(YhPartVoucherInfo yhpvi) {
		return this.cassetteDao.saveYhPartVoucherIn(yhpvi);
	}

	@Override
	public boolean updateYhPartVoucherIn(YhPartVoucherInfo yhpvi) {
		return this.cassetteDao.updateYhPartVoucherIn(yhpvi);
	}
	
	@Override
	public boolean delYhPartVoucherIn(YhPartVoucherInfo yhpvi) {
		return this.cassetteDao.delYhPartVoucherIn(yhpvi);
	}

	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean queryYhPartVoucherDetailIn(int pageSize, int pageNo,
			Map<String, Integer> map) {
		return this.cassetteDao.queryYhPartVoucherDetailIn(pageSize,pageNo,map);
	}

	@Override
	public boolean delYhPartVoucherDetailIn(YhPartVoucherDetail yhpvd) {
		return this.cassetteDao.delYhPartVoucherDetailIn(yhpvd);
	}

	@Override
	public boolean saveYhPartVoucherDetailIn(YhPartVoucherDetail yhpvd) {
		return this.cassetteDao.saveYhPartVoucherDetailIn(yhpvd);
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getYhPartVoucherOut(int pageSize, int pageNo,
			Map<String, String> map) {
		return this.cassetteDao.getYhPartVoucherOut(pageSize,pageNo,map);
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean affirmYhPartVoucherInId(Integer partVoucherId, String empId) {
		return this.cassetteDao.affirmYhPartVoucherInId(partVoucherId,empId);
	}

	@SuppressWarnings("unchecked")
	@Override
	public PageBean affirmYhPartVoucherOutId(Integer partVoucherId, String empId) {
		return this.cassetteDao.affirmYhPartVoucherOutId(partVoucherId,empId);
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getYhPartAcctDetailAcctQty(Map<String, String> map) {
		return this.cassetteDao.getYhPartAcctDetailAcctQty(map);
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getYhSaveRepeat(Map<String, Object> map) {
		return this.cassetteDao.getYhSaveRepeat(map);
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getYhPartInventoryQuery(int pageSize, int pageNo,Map<String, Object> map) {
		return this.cassetteDao.getYhPartInventoryQuery(pageSize,pageNo,map);
	}

	@SuppressWarnings("unchecked")
	@Override
	public PageBean getYhPartInventoryQueryDetail(int pageSize, int pageNo,Map<String, Object> map) {
		return this.cassetteDao.getYhPartInventoryQueryDetail(pageSize,pageNo,map);
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean queryYhPartPurchaseInfoByID(int pageSize, int pageNo,
			Map<String, Object> map) {
		return this.cassetteDao.queryYhPartPurchaseInfoByID(pageSize,pageNo,map);
	}
	
	@Override
	public Object inputYhPartVoucherDetailIn(int pvId,String id) {
		return this.cassetteDao.inputYhPartVoucherDetailIn(pvId,id);
		
	}
	
	@Override
	public boolean updateYhPartVoucherDetailIn(YhPartVoucherDetail yhpvd) {
		return this.cassetteDao.updateYhPartVoucherDetailIn(yhpvd);
	}
	
	@Override
	public ArrayList<Object[]> getYhPartInventoryQueryArr(int pageSize, int pageNo,
			Map<String, Object> map) {
		return this.cassetteDao.getYhPartInventoryQueryArr(pageSize,pageNo,map);
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean queryYhPartGGType(int pageSize, int pageNo,
			Map<String, Object> map) {
		return this.cassetteDao.queryYhPartGGType(pageSize,pageNo,map);

	}

	@Override
	public ArrayList<Object[]> getYhPartInventoryQueryDetailArr(int pageSize,
			int pageNo, Map<String, Object> map) {
		return this.cassetteDao.getYhPartInventoryQueryDetailArr(pageSize,pageNo,map);
	}		
	/**
	 * Arron END
	 */
	
	
	/**
	 * Bridge
	 * 1.药盒入库
	 * 2.药盒出库
	 */
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getCasVoucherInList(int limit, int start ,String acct_type,String hosp_code,String confirm_bdate,String confirm_edate,String store_type,String confirm_flag)
	{
		return cassetteDao.getCasVoucherInList(limit, start,acct_type,hosp_code,confirm_bdate,confirm_edate,store_type,confirm_flag);
	}
	
	//查询药盒入库详细信息
	@SuppressWarnings("unchecked")
	public PageBean getCasVoucherIDetailn(int pageSize, int pageNo,Map<String, Integer> map){
		return cassetteDao.getCasVoucherIDetailn(pageSize, pageNo, map);
	}
	
	@SuppressWarnings("unchecked")
	public PageBean getCasVoucherDetaiAll(int limit, int start,Map<String, String> map){
		return cassetteDao.getCasVoucherDetaiAll(limit,start,map);
	}

	public boolean saveYhCasVoucherIn(YhCassetteVoucherInfo ycvi){
		return cassetteDao.saveYhCasVoucherIn(ycvi);
	}
	
	@SuppressWarnings("unchecked")
	public PageBean saveYhCasVoucherOut(final Integer voucherId, final String orderNo,final String acctType){
		return cassetteDao.saveYhCasVoucherOut(voucherId,orderNo,acctType);
	}
	
	public boolean updateYhCasVoucherIn(YhCassetteVoucherInfo ycvi){
		return cassetteDao.updateYhCasVoucherIn(ycvi);
	}
	
	public boolean delYhCasVoucherIn(YhCassetteVoucherInfo ycvi){
		return this.cassetteDao.delYhCasVoucherIn(ycvi);
	}
	
	@SuppressWarnings("unchecked")
	public PageBean updateYhCasVoucherDetail(final Integer voucherId, final String casId,final String acct_type){
		return cassetteDao.updateYhCasVoucherDetail(voucherId,casId,acct_type);
	}
	
	//删除药盒 delYhCasDetailIn
	public boolean delYhCasDetailIn(YhCassetteVoucherDetail ycvd){
		return cassetteDao.delYhCasDetailIn(ycvd);
	};
	
	@Override
	public List<Object[]> getYhCassetteVoucherDetailByVoucherIdAndCasId(
			String voucherID, String casID)
	{
		return cassetteDao.getYhCassetteVoucherDetailByVoucherIdAndCasId(voucherID, casID);
	}

	@SuppressWarnings("unchecked")
	@Override
	public PageBean getYhCassetteVoucherDetailListByVoucherId(String voucherID)
	{
		return cassetteDao.getYhCassetteVoucherDetailListByVoucherId(voucherID);
	}
	
	//确认药盒入库单
	@SuppressWarnings("unchecked")
	public PageBean execProcCasConfirm(Integer voucherId, String empId,String storeType){
		return cassetteDao.execProcCasConfirm(voucherId,empId,storeType);
	};
	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getCasVoucherOrderNo(int limit, int start ,String acct_type,String confirm_bdate,String confirm_edate,String confirm_flag)
	{
		return cassetteDao.getCasVoucherOrderNo(limit, start,acct_type,confirm_bdate,confirm_edate,confirm_flag);
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getCasVoucherOutList(int limit, int start ,String acct_type,String hosp_code,String confirm_bdate,String confirm_edate,String store_type,String confirm_flag)
	{
		return cassetteDao.getCasVoucherOutList(limit, start,acct_type,hosp_code,confirm_bdate,confirm_edate,store_type,confirm_flag);
	}
	
	public boolean updateYhCasVoucherOut(YhCassetteVoucherInfo ycvi){
		return cassetteDao.updateYhCasVoucherOut(ycvi);
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getCasVoucherOrderOutList(int limit, int start ,String acct_type,String confirm_bdate,String confirm_edate,String confirm_flag)
	{
		return cassetteDao.getCasVoucherOrderOutList(limit, start,acct_type,confirm_bdate,confirm_edate,confirm_flag);
	}
	
	//确认药盒出库单
	@SuppressWarnings("unchecked")
	public PageBean execProcCasOutConfirm(Integer voucherId, String empId){
		return cassetteDao.execProcCasOutConfirm(voucherId,empId);
	}
	
	//获得可出库订单
	@SuppressWarnings("unchecked")
	public PageBean getYhCassetteShipOrderList(final int pageSize, final int pageNo){
		return cassetteDao.getYhCassetteShipOrderList(pageSize,pageNo);
	}
	
	//获得已审批药盒订单
	@SuppressWarnings("unchecked")
	public PageBean getCasPurchaseInfoApprovedList(final int pageSize, final int pageNo){
		return cassetteDao.getCasPurchaseInfoApprovedList(pageSize,pageNo);
	}
	
	public boolean saveCassetteVoucherDetailFromExcel(YhCassetteVoucherDetail ycvd){
		return cassetteDao.saveCassetteVoucherDetailFromExcel(ycvd);
	}
	
	@SuppressWarnings("unchecked")
	public PageBean getYhCassetteVoucherDetailOutFreeList(final int pageSize, final int pageNo,String vane,String casCode,String storeType)
	{
		return cassetteDao.getYhCassetteVoucherDetailOutFreeList(pageSize,pageNo,vane,casCode,storeType);
	}
	
	@SuppressWarnings("unchecked")
	public PageBean addYhCasVoucherDetailOtherOut(int voucher_id,String cas_id)
	{
		return cassetteDao.addYhCasVoucherDetailOtherOut(voucher_id,cas_id);
	}
	
	public List<Object[]> getYhCassetteInventoryForExcel(final Map<String, String> conditions){
		return cassetteDao.getYhCassetteInventoryForExcel(conditions);
	}
	
	//查询药盒出库详细信息
	@SuppressWarnings("unchecked")
	public PageBean getCasVoucherDetailOut(int pageSize, int pageNo,Map<String, Integer> map){
		return cassetteDao.getCasVoucherDetailOut(pageSize, pageNo, map);
	}
	
	//确认药盒出库单
	@SuppressWarnings("unchecked")
	public PageBean execProcCasOutConfirmCancel(Integer voucherId, String empId){
		return cassetteDao.execProcCasOutConfirmCancel(voucherId,empId);
	}
	//***************************药盒库存查询*********************************
	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getHospMachineDetailsService(Map<String, String> map) {
		return this.cassetteDao.getHospCassetteMachineDao(map);
	}

	@SuppressWarnings("unchecked")
	public PageBean getHospCassetteDetailsService(int limit, int start, String hospCode) {
		return this.cassetteDao.getHospCassetteDetailsDao(limit,start,hospCode);
	}

	@SuppressWarnings("unchecked")
	public PageBean getSendCasListService(int pageSize, int pageNo,String hosp_code,String date_start,String date_end) {
		return this.cassetteDao.getSendCasListDao(pageSize,pageNo,hosp_code,date_start,date_end);
	}

	@SuppressWarnings("unchecked")
	public PageBean getOrderDetailList(int pageSize, int pageNo,Map<String,Object> map){
				return this.cassetteDao.getOrderDetailDao(pageSize, pageNo,map);
	}

	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getYhCasInventoryQuery(int pageSize, int pageNo,Map<String, String> map) {
		return this.cassetteDao.getYhCasInventoryQuery(pageSize,pageNo,map);
	}
	

	@SuppressWarnings("unchecked")
	@Override
	public PageBean getYhCasInventoryQueryDetail(int pageSize, int pageNo,Map<String, String> map) {
		return (PageBean) this.cassetteDao.getYhCasInventoryQueryDetail(pageSize,pageNo,map);
	}
	@Override
	public ArrayList<Object[]> getYhCasInventoryQueryDetailExcel(int pageSize,
			int pageNo, Map<String, Object> map) {
		return this.cassetteDao.getYhCasInventoryQueryDetailExcel(pageSize,pageNo,map);
	}
	@Override
	public ArrayList<Object[]> getYhCasInventoryQueryArr(int pageSize,
			int pageNo, Map<String, Object> map) {
		return this.cassetteDao.getYhCasInventoryQueryArr(pageSize, pageNo, map);
	}

	//药盒订单
	//复制订单
	
	//导出Excel
	public List<Object[]> getExportExcelOrderInfo(final Map<String, String> conditions){
		return cassetteDao.getExportExcelOrderInfo(conditions);
	}
	//确认药盒出库单
	@SuppressWarnings("unchecked")
	public PageBean execCasOrderDetailCopy(final String orderNo,final String casCode, final int reqId){
		return cassetteDao.execCasOrderDetailCopy(orderNo,casCode,reqId);
	}
	//***************************药盒发货单*****************************
	public List<Object[]> getYhCasShipDetailForExcel(final Map<String, String> conditions){
		return cassetteDao.getYhCasShipDetailForExcel(conditions);
	}
	//零件出入库汇总
	@SuppressWarnings("unchecked")
	public PageBean getCasPartInOutCollectList(int pageSize, int pageNo,Map<String, String> map){
		return this.cassetteDao.getCasPartInOutCollectList(pageSize, pageNo, map);
	}
	//药盒装配汇总
	@SuppressWarnings("unchecked")
	public PageBean getCasAsmCollectList(int pageSize, int pageNo,Map<String, String> map){
		return this.cassetteDao.getCasAsmCollectList(pageSize, pageNo, map);
	}
	//零件出入库汇总for excel
	public List<Object[]> getCasPartInOutCollectListForExcel(final Map<String, String> conditions){
		return this.cassetteDao.getCasPartInOutCollectListForExcel(conditions);
	}
	//药盒装配汇总明细
	@SuppressWarnings("unchecked")
	public PageBean getCasAsmCollectDetail(int pageSize, int pageNo,Map<String, String> map){
		return this.cassetteDao.getCasAsmCollectDetail(pageSize, pageNo, map);
	}
	//药盒装配汇总for excel
	public List<Object[]> getCasAsmCollectListForExcel(final Map<String, String> conditions){
		return this.cassetteDao.getCasAsmCollectListForExcel(conditions);
	}
	//查找order_no
	@SuppressWarnings("unchecked")
	public PageBean getCasVoucherOutOrderNo(Map<String, Object> map){
		return this.cassetteDao.getCasVoucherOutOrderNo(map);
	}
	public List<Object[]> getCassetteShipForEmail(String id){
		return this.cassetteDao.getCassetteShipForEmail(id);
	}
	public String getEmpByShipInfo(final String id){
		return this.cassetteDao.getEmpByShipInfo(id);
	}
	/**
	 * Bridge END
	 */
	
	/**
	 * Pumbaa
	 * 药盒发货
	 */
	@Override
	public boolean delYhCassetteShipDetail(YhCassetteShipDetail sd)
	{
		return cassetteDao.delYhCassetteShipDetail(sd);
	}

	@Override
	public boolean delYhCassetteShipInfo(YhCassetteShipInfo si)
	{
		return cassetteDao.delYhCassetteShipInfo(si);
	}

	@SuppressWarnings("unchecked")
	@Override
	public PageBean getYhCassetteShipDetailListByShipId(String shipID)
	{
		return cassetteDao.getYhCassetteShipDetailListByShipId(shipID);
	}

	@Override
	public YhCassetteShipInfo getYhCassetteShipInfoByShipid(String shipID)
	{
		return cassetteDao.getYhCassetteShipInfoByShipid(shipID);
	}

	@SuppressWarnings("unchecked")
	@Override
	public PageBean getYhCassetteShipInfoPage(int pageSize, int pageNo,
			Map<String, String> conditions)
	{
		return cassetteDao.getYhCassetteShipInfoPage(pageSize, pageNo, conditions);
	}

	@Override
	public boolean saveYhCassetteShipDetail(YhCassetteShipDetail sd)
	{
		return cassetteDao.saveYhCassetteShipDetail(sd);
	}

	@Override
	public boolean saveYhCassetteShipInfo(YhCassetteShipInfo si)
	{
		return cassetteDao.saveYhCassetteShipInfo(si);
	}

	@Override
	public boolean updateYhCassetteShipInfo(YhCassetteShipInfo si)
	{
		return cassetteDao.updateYhCassetteShipInfo(si);
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getOrderSummaryToShipList()
	{
		return cassetteDao.getOrderSummaryToShipList();
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getVoucherIdListByAgencyId(String agencyID)
	{
		return cassetteDao.getVoucherIdListByAgencyId(agencyID);
	}

	
	@Override
	public List<Object[]> getYhCassetteOrderDetailListByShipId(final String shipID)
	{
		return cassetteDao.getYhCassetteOrderDetailListByShipId(shipID);
	}
	
	@Override
	public Integer delYhCassetteShipDetail(String shipID)
	{
		return cassetteDao.delYhCassetteShipDetail(shipID);
	}
	
	@Override
	public boolean updateYhCassetteShipDetail(Map<String, String> params)
	{
		return cassetteDao.updateYhCassetteShipDetail(params);
	}
	
	@Override
	public List<Object[]> execProcShipConfirm(String shipID, String empcode)
	{
		return cassetteDao.execProcShipConfirm(shipID, empcode);
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getYhCassetteHospShipLogPage(int pageSize, int pageNo,
			Map<String, String> conditions)
	{
		return cassetteDao.getYhCassetteHospShipLogPage(pageSize, pageNo, conditions);
	}
	
	@Override
	public List<Object[]> getYhCassetteHospShipLogForExcel(
			Map<String, String> conditions)
	{
		return cassetteDao.getYhCassetteHospShipLogForExcel(conditions);
	}
	private CommonDao commonDao;
	
	private MessageDao messageDao;

	public void setMessageDao(MessageDao messageDao)
	{
		this.messageDao = messageDao;
	}

	public void setCommonDao(CommonDao commonDao)
	{
		this.commonDao = commonDao;
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getFeeCas(int pageSize, int pageNo,Map<String, String> conditions)
	{
		return cassetteDao.getFeeCas(pageSize, pageNo, conditions);
	}
	
	static class IDS{
        private int req_id;
        private int item_id;

        public int getReq_id() {
            return req_id;
        }

        public void setReq_id(int req_id) {
            this.req_id = req_id;
        }

        public int getItem_id() {
            return item_id;
        }

        public void setItem_id(int item_id) {
            this.item_id = item_id;
        }
    }
	// 开票提交
	@Override
	public void saveCasInvoiceNotice(YhCassetteInvoice yci){
		Integer max_invoice_id = commonDao.getNewId("max_invoice_id");
		List<IDS> list = new ArrayList<IDS>();
        list = JSONObject.parseArray(yci.getIds(), IDS.class);
        for (IDS id:list) {
            cassetteDao.updateOrderDetailInvoiceIdByIds(id.getReq_id(), id.getItem_id(), max_invoice_id);
        }
        yci.setInvoice_id(max_invoice_id);
		yci.setCreate_time(new Timestamp(new Date().getTime()));
		//已经提交财务
		yci.setInvoice_status("0");
		//已经通知
		yci.setNotice_status("1");
		yci.setIds("");//防止数据过长
		cassetteDao.saveCasInvoiceNotice(yci);
		//微信通知
		MessageRecord m = new MessageRecord();
		m.setMessage_id(commonDao.getNewId("max_message_id"));
		m.setMessage_type("H");
		m.setMessage_content("你有新的付费药盒需要开票！开票详情：付款人："+yci.getPayer()+" 最终用户："+yci.getFinal_user()+" 公司名："+yci.getCompany_name()+" 发票类型："+yci.getInvoice_type()+" 票号："+yci.getInvoice_no()+" 公司地址："+yci.getCompany_address()+" 税号:"+yci.getTax_number()+" 开户行："+yci.getBank()+" 账户："+yci.getBank_account()+" 发票邮寄地址："+yci.getMail_address()+" 开票金额："+yci.getInvoice_account());
		m.setSend_emp("00000");
		m.setWechat_no("13683678318");
		m.setReceive_emp("13683678318");
		m.setOccur_time(new Timestamp(new Date().getTime()));
		m.setStatus("2");
		messageDao.saveMessageRecord(m);
	}
	//撤销开票
	@Override
	public void cancleCasInvoiceNotice(Integer invoiceId){
		cassetteDao.cancleDetailInvoiceId(invoiceId);
		cassetteDao.delInvoice(invoiceId);
		//微信通知
		MessageRecord m = new MessageRecord();
		m.setMessage_id(commonDao.getNewId("max_message_id"));
		m.setMessage_type("M");
		m.setMessage_content("付费药盒开票被撤销，连续药盒部门，及时沟通！");
		m.setSend_emp("00000");
		m.setWechat_no("13683678318");
		m.setReceive_emp("13683678318");
		m.setOccur_time(new Timestamp(new Date().getTime()));
		m.setStatus("2");
		messageDao.saveMessageRecord(m);
	}
	private FinancialDao		financialDao;
	
	public void setFinancialDao(FinancialDao financialDao)
	{
		this.financialDao = financialDao;
	}

	// 回款确认
	@Override
	public void saveYHRemit(FYRemitClaim claim){
        if(claim==null){
        	throw new RuntimeException("非法数据claim");
        }
        if(claim.getClaim_id()==null){
        	throw new RuntimeException("非法数据claimID");
        }
        List<IDS> list = new ArrayList<IDS>();
        list = JSONObject.parseArray(claim.getIds(), IDS.class);
        Integer claimId = commonDao.getNewId("max_claim_id");
        for (IDS id:list) {
        	if (claim.getClaim_id()==-1)
			{
        		cassetteDao.updateOrderDetailClaimIdByIds(id.getReq_id(), id.getItem_id(), claimId);
			}else{
				cassetteDao.updateOrderDetailClaimIdByIds(id.getReq_id(), id.getItem_id(), claim.getClaim_id());
			}
        	
        }
        if(claim.getClaim_id()!=-1){
        	
        	FYRemitClaim dbClaim = financialDao.getRemitClaim(claim.getClaim_id());
        	if(dbClaim == null){
            	throw new RuntimeException("查询不到数据");
            }
            dbClaim.setPayer(claim.getPayer());
            dbClaim.setIds("");
            dbClaim.setClaim_status("1");//回款确认
            financialDao.saveOrUpateRemitClaim(dbClaim);
        }else{
        	FYRemitClaim specClaim = new FYRemitClaim();
        	specClaim.setClaim_id(claimId);
        	specClaim.setPayer("--");
        	specClaim.setClaim_status("T");//回款确认特殊处理
        	financialDao.saveOrUpateRemitClaim(specClaim);
        }
	}
	@Override
	public void cancleAcct(Integer claimId){
		
		cassetteDao.cancleDetailClaimId(claimId);
		financialDao.updateClaim(claimId);
       
	}
	public List<Object[]> getFeeYhForExcel(Map<String, String> conditions){
		return cassetteDao.getFeeYhForExcel(conditions);
	}
	public List<Object[]> getexportExcelShipDetail(Map<String, String> conditions){
		return cassetteDao.getExportExcelShipDetail(conditions);
	}
	
	@Override
	public Integer getPartSpecCount(String partspec)
	{
		return cassetteDao.getPartSpecCount(partspec);
	}
	
	@Override
	public Integer getHospCasLimit(String hospcode)
	{
		return cassetteDao.getHospCasLimit(hospcode);
	}
	@SuppressWarnings("unchecked")
	@Override
	public PageBean cancleCassetteOrderDetail(String code, String id)
	{
		
		return this.cassetteDao.cancleCassetteOrderDetail(code,id);
	}
}