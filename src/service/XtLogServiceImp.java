package service;

import dao.CommonDao;
import dao.XtLogDao;
import util.PageBean;

public class XtLogServiceImp implements XtLogService {

	private CommonDao commonDao;
	private XtLogDao xtLogDao;
	
	@SuppressWarnings("unchecked")
	public PageBean list(String empCode, String startTime, String endTime, int start, int limit) {
		return xtLogDao.list(empCode, startTime, endTime, start, limit);
	}


	public Boolean log(String subSysId, String moduleId, String desc, String empCode, String level) {
		return xtLogDao.save(commonDao.getNewId("max_log_id"), subSysId, moduleId, desc, empCode, level);
	}

	public void setCommonDao(CommonDao commonDao) {
		this.commonDao = commonDao;
	}

	public void setXtLogDao(XtLogDao xtLogDao) {
		this.xtLogDao = xtLogDao;
	}

}
