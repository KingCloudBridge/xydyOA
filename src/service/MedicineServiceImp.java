package service;

import java.util.List;
import java.util.Map;

import dao.MedicineDao;
import medicine.YhDruginfo;
import medicine.YhHospAtfCasInfo;
import medicine.YhManufacture;
import medicine.YhPartType;
import medicine.YhPartinfo;
import util.PageBean;

public class MedicineServiceImp implements MedicineService 
{

	
	
	private MedicineDao medicineDao;
	
	/**
	 * 药盒零件Action
	 */
	//获取药盒零件
	@SuppressWarnings("unchecked")
	public PageBean getYhPartInfo(int pageSize,int pageNo){
		return this.medicineDao.getYhPartInfo(pageSize,pageNo);
	}
	
	//保存药盒零件
	public boolean saveYhPartInfo(YhPartinfo yhp)
	{
		return this.medicineDao.saveYhPartInfo(yhp);
	}

	//修改药盒零件
	public boolean updateYhPartInfo(YhPartinfo yhp)
	{
		return this.medicineDao.updateYhPartInfo(yhp);
	}

	//删除 药盒零件
	public boolean delYhPartInfo(YhPartinfo yhp)
	{
		return this.medicineDao.delYhPartInfo(yhp);
	}

	/**
	 * 药盒零件END
	 */


	/**
	 * 药品信息Action
	 */
	//删除药品信息
	@Override
	public boolean delYhDrugInfo(YhDruginfo yhd, String yhDrugLogEmpname) {
		return this.medicineDao.delYhDrugInfo(yhd,yhDrugLogEmpname);
		
	}

	//获取药品信息
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getYhDrugInfo(int pageSize, int pageNo, Map<String, Object> map) {
		return this.medicineDao.getYhDrugInfo(pageSize,pageNo,map);
	}

	//保存药品信息
	@Override
	public boolean saveYhDrugInfo(YhDruginfo yhd, String yhDrugLogEmpname) {
		return this.medicineDao.saveYhDrugInfo(yhd,yhDrugLogEmpname);
		
	}

	//修改药品信息
	@Override
	public boolean updateYhDrugInfo(YhDruginfo yhd, String yhDrugLogEmpname) {
		return this.medicineDao.updateYhDrugInfo(yhd,yhDrugLogEmpname);
		
	}
	/**
	 * 药品信息END
	 */
	
	
	public MedicineDao getMedicineDao() {
		return medicineDao;
	}

	public void setMedicineDao(MedicineDao medicineDao) {
		this.medicineDao = medicineDao;
	}

	@Override
	public boolean delYhPartType(YhPartType yhpt) {
		return this.medicineDao.delYhPartType(yhpt);
	}

	@SuppressWarnings("unchecked")
	@Override
	public PageBean getYhPartType(int pageSize, int pageNo, Map<String,String> map) {
		return this.medicineDao.getYhPartType(pageSize,pageNo,map);

	}

	@Override
	public boolean saveYhPartType(YhPartType yhpt) {
		return this.medicineDao.saveYhPartType(yhpt);
	}

	@Override
	public boolean updateYhPartType(YhPartType yhpt) {
		return this.medicineDao.updateYhPartType(yhpt);
	}


	@SuppressWarnings("unchecked")
	@Override
	public PageBean getYhManufacture(int pageSize, int pageNo,
			Map<String, String> map) {
		return this.medicineDao.getYhManufacture(pageSize,pageNo,map);
	}

	@Override
	public boolean saveYhManufacture(YhManufacture yhmf) {
		return this.medicineDao.saveYhManufacture(yhmf);
	}

	@Override
	public boolean updateYhManufacture(YhManufacture yhmf) {
		return this.medicineDao.updateYhManufacture(yhmf);
	}

	@Override
	public boolean delYhManufacture(YhManufacture yhmf) {
		return this.medicineDao.delYhManufacture(yhmf);
	}


	@SuppressWarnings("unchecked")
	@Override
	public PageBean getYhHospAtfCasInfo(int pageSize, int pageNo,
			Map<String, String> map) {
		return this.medicineDao.getYhHospAtfCasInfo(pageSize,pageNo,map);
	}

	@Override
	public boolean saveYhHospAtfCasInfo(YhHospAtfCasInfo yhaf) {
		return this.medicineDao.saveYhHospAtfCasInfo(yhaf);
	}

	@Override
	public boolean updateYhHospAtfCasInfo(YhHospAtfCasInfo yhaf) {
		return this.medicineDao.updateYhHospAtfCasInfo(yhaf);
	}

	@Override
	public boolean delYhHospAtfCasInfo(YhHospAtfCasInfo yhaf) {
		return this.medicineDao.delYhHospAtfCasInfo(yhaf);
	}

	@SuppressWarnings("unchecked")
	@Override
	public PageBean queryYhHospital(int pageSize, int pageNo,Map<String, String> map) {
		return this.medicineDao.queryYhHospital(pageSize,pageNo,map);
	}

	@SuppressWarnings("unchecked")
	@Override
	public PageBean getYhDrugInfoLog(int pageSize, int pageNo) {
		return this.medicineDao.getYhDrugInfoLog(pageSize,pageNo);
	}

	@Override
	public Object yhLog(String drugCode, String logEmpname, String logType) {
		return this.medicineDao.yhLog(drugCode,logEmpname,logType);
		
	}
	
	//Bridge begin
	 
	@Override
	public List<Object[]> getOutputExcelDrugInfo(final Map<String, String> conditions)
	{
		return medicineDao.getOutputExcelDrugInfo(conditions);
	}
	
	public boolean cancelYhDrugInfo(final Map<String, String> conditions)
	{
		return medicineDao.cancelYhDrugInfo(conditions);
	}
	
	//获取所有药品信息
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getYhDrugInfoAll(int pageSize, int pageNo, Map<String, Object> map) {
		return this.medicineDao.getYhDrugInfoAll(pageSize,pageNo,map);
	}
	
	//Bridge end


}
