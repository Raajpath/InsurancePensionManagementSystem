var $wnd = $wnd || window.parent;
var __gwtModuleFunction = $wnd.ipms;
var $sendStats = __gwtModuleFunction.__sendStats;
$sendStats('moduleStartup', 'moduleEvalStart');
var $gwt_version = "2.10.0";
var $strongName = '3BEE0A983FAD934E5D388B5675B4F318';
var $gwt = {};
var $doc = $wnd.document;
var $moduleName, $moduleBase;
function __gwtStartLoadingFragment(frag) {
var fragFile = 'deferredjs/' + $strongName + '/' + frag + '.cache.js';
return __gwtModuleFunction.__startLoadingFragment(fragFile);
}
function __gwtInstallCode(code) {return __gwtModuleFunction.__installRunAsyncCode(code);}
function __gwt_isKnownPropertyValue(propName, propValue) {
return __gwtModuleFunction.__gwt_isKnownPropertyValue(propName, propValue);
}
function __gwt_getMetaProperty(name) {
return __gwtModuleFunction.__gwt_getMetaProperty(name);
}
var $stats = $wnd.__gwtStatsEvent ? function(a) {
return $wnd.__gwtStatsEvent && $wnd.__gwtStatsEvent(a);
} : null;
var $sessionId = $wnd.__gwtStatsSessionId ? $wnd.__gwtStatsSessionId : null;
var $intern_0 = 2147483647, $intern_1 = 3.141592653589793, $intern_2 = {3:1}, $intern_3 = {3:1, 7:1, 6:1}, $intern_4 = {11:1, 15:1, 3:1, 5:1, 4:1}, $intern_5 = {15:1, 29:1, 3:1, 5:1, 4:1}, $intern_6 = {15:1, 50:1, 3:1, 5:1, 4:1}, $intern_7 = {15:1, 51:1, 3:1, 5:1, 4:1}, $intern_8 = {28:1, 3:1, 5:1, 4:1}, $intern_9 = {75:1, 3:1, 7:1, 6:1}, $intern_10 = {57:1, 3:1, 6:1}, $intern_11 = 65535, $intern_12 = 4194303, $intern_13 = 1048575, $intern_14 = 524288, $intern_15 = 4194304, $intern_16 = 17592186044416, $intern_17 = 1000000000, $intern_18 = -17592186044416, $intern_19 = {104:1, 3:1}, $intern_20 = {16:1, 12:1, 14:1, 13:1, 17:1, 9:1, 8:1}, $intern_21 = {16:1, 12:1, 14:1, 13:1, 58:1, 17:1, 9:1, 8:1}, $intern_22 = {40:1, 167:1}, $intern_23 = {34:1, 18:1}, $intern_24 = 16777216, $intern_25 = 33554432, $intern_26 = 67108864, $intern_27 = {22:1, 3:1, 5:1, 4:1}, $intern_28 = {16:1, 12:1, 14:1, 13:1, 39:1, 17:1, 9:1, 8:1}, $intern_29 = {16:1, 12:1, 14:1, 13:1, 39:1, 17:1, 93:1, 9:1, 8:1}, $intern_30 = {49:1, 3:1, 5:1, 4:1}, $intern_31 = {3:1, 67:1, 6:1}, $intern_32 = {72:1, 40:1}, $intern_33 = {414:1, 40:1}, $intern_34 = -2147483648, $intern_35 = 0.3010299956639812, $intern_36 = 4294967295, $intern_37 = {l:0, m:0, h:524288}, $intern_38 = {90:1}, $intern_39 = {32:1}, $intern_40 = {47:1}, $intern_41 = {3:1, 32:1};
var _, prototypesByTypeId_0, initFnList_0, permutationId = -1;
function setGwtProperty(propertyName, propertyValue){
  typeof window === 'object' && typeof window['$gwt'] === 'object' && (window['$gwt'][propertyName] = propertyValue);
}

function gwtOnLoad_0(errFn, modName, modBase, softPermutationId){
  ensureModuleInit();
  var initFnList = initFnList_0;
  $moduleName = modName;
  $moduleBase = modBase;
  permutationId = softPermutationId;
  function initializeModules(){
    for (var i = 0; i < initFnList.length; i++) {
      initFnList[i]();
    }
  }

  if (errFn) {
    try {
      $entry(initializeModules)();
    }
     catch (e) {
      errFn(modName, e);
    }
  }
   else {
    $entry(initializeModules)();
  }
}

function ensureModuleInit(){
  initFnList_0 == null && (initFnList_0 = []);
}

function addInitFunctions(){
  ensureModuleInit();
  var initFnList = initFnList_0;
  for (var i = 0; i < arguments.length; i++) {
    initFnList.push(arguments[i]);
  }
}

function typeMarkerFn(){
}

function toString_8(object){
  var number;
  if (Array.isArray(object) && object.typeMarker === typeMarkerFn) {
    return $getName(getClass__Ljava_lang_Class___devirtual$(object)) + '@' + (number = hashCode__I__devirtual$(object) >>> 0 , number.toString(16));
  }
  return object.toString();
}

function portableObjCreate(obj){
  function F(){
  }

  ;
  F.prototype = obj || {};
  return new F;
}

function emptyMethod(){
}

function defineClass(typeId, superTypeIdOrPrototype, castableTypeMap){
  var prototypesByTypeId = prototypesByTypeId_0, superPrototype;
  var prototype_0 = prototypesByTypeId[typeId];
  var clazz = prototype_0 instanceof Array?prototype_0[0]:null;
  if (prototype_0 && !clazz) {
    _ = prototype_0;
  }
   else {
    _ = (superPrototype = superTypeIdOrPrototype && superTypeIdOrPrototype.prototype , !superPrototype && (superPrototype = prototypesByTypeId_0[superTypeIdOrPrototype]) , portableObjCreate(superPrototype));
    _.castableTypeMap = castableTypeMap;
    !superTypeIdOrPrototype && (_.typeMarker = typeMarkerFn);
    prototypesByTypeId[typeId] = _;
  }
  for (var i = 3; i < arguments.length; ++i) {
    arguments[i].prototype = _;
  }
  clazz && (_.___clazz = clazz);
}

$wnd.goog = $wnd.goog || {};
$wnd.goog.global = $wnd.goog.global || $wnd;
prototypesByTypeId_0 = {};
function $equals(this$static, other){
  return maskUndefined(this$static) === maskUndefined(other);
}

function Object_0(){
}

function equals_Ljava_lang_Object__Z__devirtual$(this$static, other){
  return instanceOfString(this$static)?$equals_1(this$static, other):instanceOfDouble(this$static)?$equals_0(this$static, other):instanceOfBoolean(this$static)?(checkCriticalNotNull(this$static) , maskUndefined(this$static) === maskUndefined(other)):hasJavaObjectVirtualDispatch(this$static)?this$static.equals_0(other):isJavaArray(this$static)?$equals(this$static, other):!!this$static && !!this$static.equals?this$static.equals(other):maskUndefined(this$static) === maskUndefined(other);
}

function getClass__Ljava_lang_Class___devirtual$(this$static){
  return instanceOfString(this$static)?Ljava_lang_String_2_classLit:instanceOfDouble(this$static)?Ljava_lang_Double_2_classLit:instanceOfBoolean(this$static)?Ljava_lang_Boolean_2_classLit:hasJavaObjectVirtualDispatch(this$static)?this$static.___clazz:isJavaArray(this$static)?this$static.___clazz:this$static.___clazz || Array.isArray(this$static) && getClassLiteralForArray(Lcom_google_gwt_core_client_JavaScriptObject_2_classLit, 1) || Lcom_google_gwt_core_client_JavaScriptObject_2_classLit;
}

function hashCode__I__devirtual$(this$static){
  return instanceOfString(this$static)?$hashCode_1(this$static):instanceOfDouble(this$static)?$hashCode_0(this$static):instanceOfBoolean(this$static)?$hashCode(this$static):hasJavaObjectVirtualDispatch(this$static)?this$static.hashCode_1():isJavaArray(this$static)?getObjectIdentityHashCode(this$static):!!this$static && !!this$static.hashCode?this$static.hashCode():getObjectIdentityHashCode(this$static);
}

defineClass(1, null, {}, Object_0);
_.equals_0 = function equals(other){
  return $equals(this, other);
}
;
_.getClass_0 = function getClass_0(){
  return this.___clazz;
}
;
_.hashCode_1 = function hashCode_0(){
  return getObjectIdentityHashCode(this);
}
;
_.toString_0 = function toString_0(){
  var number;
  return $getName(getClass__Ljava_lang_Class___devirtual$(this)) + '@' + (number = hashCode__I__devirtual$(this) >>> 0 , number.toString(16));
}
;
_.equals = function(other){
  return this.equals_0(other);
}
;
_.hashCode = function(){
  return this.hashCode_1();
}
;
_.toString = function(){
  return this.toString_0();
}
;
function canCast(src_0, dstId){
  if (instanceOfString(src_0)) {
    return !!stringCastMap[dstId];
  }
   else if (src_0.castableTypeMap) {
    return !!src_0.castableTypeMap[dstId];
  }
   else if (instanceOfDouble(src_0)) {
    return !!doubleCastMap[dstId];
  }
   else if (instanceOfBoolean(src_0)) {
    return !!booleanCastMap[dstId];
  }
  return false;
}

function castTo(src_0, dstId){
  checkCriticalType(src_0 == null || canCast(src_0, dstId));
  return src_0;
}

function castToArray(src_0){
  var elementTypeCategory;
  checkCriticalType(src_0 == null || Array.isArray(src_0) && (elementTypeCategory = getElementTypeCategory(src_0) , !(elementTypeCategory >= 14 && elementTypeCategory <= 16)));
  return src_0;
}

function castToDouble(src_0){
  checkCriticalType(src_0 == null || instanceOfDouble(src_0));
  return src_0;
}

function castToJso(src_0){
  checkCriticalType(src_0 == null || isJsObjectOrFunction(src_0) && !(src_0.typeMarker === typeMarkerFn));
  return src_0;
}

function castToString(src_0){
  checkCriticalType(src_0 == null || instanceOfString(src_0));
  return src_0;
}

function hasJavaObjectVirtualDispatch(src_0){
  return !Array.isArray(src_0) && src_0.typeMarker === typeMarkerFn;
}

function instanceOf(src_0, dstId){
  return src_0 != null && canCast(src_0, dstId);
}

function instanceOfBoolean(src_0){
  return typeof src_0 === 'boolean';
}

function instanceOfDouble(src_0){
  return typeof src_0 === 'number';
}

function instanceOfJso(src_0){
  return src_0 != null && isJsObjectOrFunction(src_0) && !(src_0.typeMarker === typeMarkerFn);
}

function instanceOfString(src_0){
  return typeof src_0 === 'string';
}

function isJsObjectOrFunction(src_0){
  return typeof src_0 === 'object' || typeof src_0 === 'function';
}

function maskUndefined(src_0){
  return src_0 == null?null:src_0;
}

function round_int(x_0){
  return Math.max(Math.min(x_0, $intern_0), -2147483648) | 0;
}

function throwClassCastExceptionUnlessNull(o){
  checkCriticalType(o == null);
  return o;
}

var booleanCastMap, doubleCastMap, stringCastMap;
function $ensureNamesAreInitialized(this$static){
  if (this$static.typeName != null) {
    return;
  }
  initializeNames(this$static);
}

function $getName(this$static){
  $ensureNamesAreInitialized(this$static);
  return this$static.typeName;
}

function Class(){
  ++nextSequentialId;
  this.typeName = null;
  this.simpleName = null;
  this.packageName = null;
  this.compoundName = null;
  this.canonicalName = null;
  this.typeId = null;
  this.arrayLiterals = null;
}

function createClassObject(packageName, compoundClassName){
  var clazz;
  clazz = new Class;
  clazz.packageName = packageName;
  clazz.compoundName = compoundClassName;
  return clazz;
}

function createForClass(packageName, compoundClassName, typeId){
  var clazz;
  clazz = createClassObject(packageName, compoundClassName);
  maybeSetClassLiteral(typeId, clazz);
  return clazz;
}

function createForEnum(packageName, compoundClassName, typeId, superclass, enumConstantsFunc){
  var clazz;
  clazz = createClassObject(packageName, compoundClassName);
  maybeSetClassLiteral(typeId, clazz);
  clazz.modifiers = enumConstantsFunc?8:0;
  clazz.enumSuperclass = superclass;
  return clazz;
}

function createForPrimitive(className, primitiveTypeId){
  var clazz;
  clazz = createClassObject('', className);
  clazz.typeId = primitiveTypeId;
  clazz.modifiers = 1;
  return clazz;
}

function getClassLiteralForArray_0(leafClass, dimensions){
  var arrayLiterals = leafClass.arrayLiterals = leafClass.arrayLiterals || [];
  return arrayLiterals[dimensions] || (arrayLiterals[dimensions] = leafClass.createClassLiteralForArray(dimensions));
}

function getPrototypeForClass(clazz){
  if (clazz.isPrimitive()) {
    return null;
  }
  var typeId = clazz.typeId;
  return prototypesByTypeId_0[typeId];
}

function initializeNames(clazz){
  if (clazz.isArray_0()) {
    var componentType = clazz.componentType;
    componentType.isPrimitive()?(clazz.typeName = '[' + componentType.typeId):!componentType.isArray_0()?(clazz.typeName = '[L' + componentType.getName() + ';'):(clazz.typeName = '[' + componentType.getName());
    clazz.canonicalName = componentType.getCanonicalName() + '[]';
    clazz.simpleName = componentType.getSimpleName() + '[]';
    return;
  }
  var packageName = clazz.packageName;
  var compoundName = clazz.compoundName;
  compoundName = compoundName.split('/');
  clazz.typeName = join_0('.', [packageName, join_0('$', compoundName)]);
  clazz.canonicalName = join_0('.', [packageName, join_0('.', compoundName)]);
  clazz.simpleName = compoundName[compoundName.length - 1];
}

function join_0(separator, strings){
  var i = 0;
  while (!strings[i] || strings[i] == '') {
    i++;
  }
  var result = strings[i++];
  for (; i < strings.length; i++) {
    if (!strings[i] || strings[i] == '') {
      continue;
    }
    result += separator + strings[i];
  }
  return result;
}

function maybeSetClassLiteral(typeId, clazz){
  var proto;
  if (!typeId) {
    return;
  }
  clazz.typeId = typeId;
  var prototype_0 = getPrototypeForClass(clazz);
  if (!prototype_0) {
    prototypesByTypeId_0[typeId] = [clazz];
    return;
  }
  prototype_0.___clazz = clazz;
}

defineClass(125, 1, {}, Class);
_.createClassLiteralForArray = function createClassLiteralForArray(dimensions){
  var clazz;
  clazz = new Class;
  clazz.modifiers = 4;
  dimensions > 1?(clazz.componentType = getClassLiteralForArray_0(this, dimensions - 1)):(clazz.componentType = this);
  return clazz;
}
;
_.getCanonicalName = function getCanonicalName(){
  $ensureNamesAreInitialized(this);
  return this.canonicalName;
}
;
_.getName = function getName(){
  return $getName(this);
}
;
_.getSimpleName = function getSimpleName(){
  $ensureNamesAreInitialized(this);
  return this.simpleName;
}
;
_.isArray_0 = function isArray(){
  return (this.modifiers & 4) != 0;
}
;
_.isPrimitive = function isPrimitive(){
  return (this.modifiers & 1) != 0;
}
;
_.toString_0 = function toString_17(){
  return ((this.modifiers & 2) != 0?'interface ':(this.modifiers & 1) != 0?'':'class ') + ($ensureNamesAreInitialized(this) , this.typeName);
}
;
_.modifiers = 0;
var nextSequentialId = 1;
var Ljava_lang_Object_2_classLit = createForClass('java.lang', 'Object', 1);
var Ljava_lang_Class_2_classLit = createForClass('java.lang', 'Class', 125);
function $cancel(this$static){
  if (!this$static.isRunning) {
    return;
  }
  this$static.wasStarted = this$static.isStarted;
  this$static.element = null;
  this$static.isRunning = false;
  this$static.isStarted = false;
  if (this$static.requestHandle) {
    this$static.requestHandle.cancel();
    this$static.requestHandle = null;
  }
  this$static.wasStarted && this$static.onComplete();
}

function $update(this$static, curTime){
  var curRunId, finished, progress;
  curRunId = this$static.runId;
  finished = curTime >= this$static.startTime + this$static.duration;
  if (this$static.isStarted && !finished) {
    progress = (curTime - this$static.startTime) / this$static.duration;
    this$static.onUpdate((1 + $wnd.Math.cos($intern_1 + progress * $intern_1)) / 2);
    return this$static.isRunning && this$static.runId == curRunId;
  }
  if (!this$static.isStarted && curTime >= this$static.startTime) {
    this$static.isStarted = true;
    this$static.onStart();
    if (!(this$static.isRunning && this$static.runId == curRunId)) {
      return false;
    }
  }
  if (finished) {
    this$static.isRunning = false;
    this$static.isStarted = false;
    this$static.onComplete();
    return false;
  }
  return true;
}

function Animation_0(){
  Animation_1.call(this, (!instance_0 && (instance_0 = !!$wnd.requestAnimationFrame && !!$wnd.cancelAnimationFrame?new AnimationSchedulerImplStandard:new AnimationSchedulerImplTimer) , instance_0));
}

function Animation_1(scheduler){
  this.callback = new Animation$1(this);
  this.scheduler = scheduler;
}

defineClass(116, 1, {});
_.onComplete = function onComplete(){
  this.onUpdate((1 + $wnd.Math.cos(6.283185307179586)) / 2);
}
;
_.onStart = function onStart(){
  this.onUpdate((1 + $wnd.Math.cos($intern_1)) / 2);
}
;
_.duration = -1;
_.isRunning = false;
_.isStarted = false;
_.runId = -1;
_.startTime = -1;
_.wasStarted = false;
var Lcom_google_gwt_animation_client_Animation_2_classLit = createForClass('com.google.gwt.animation.client', 'Animation', 116);
function $execute(this$static, timestamp){
  $update(this$static.this$01, timestamp)?(this$static.this$01.requestHandle = this$static.this$01.scheduler.requestAnimationFrame_0(this$static.this$01.callback, this$static.this$01.element)):(this$static.this$01.requestHandle = null);
}

function Animation$1(this$0){
  this.this$01 = this$0;
}

defineClass(323, 1, {}, Animation$1);
_.execute = function execute(timestamp){
  $execute(this, timestamp);
}
;
var Lcom_google_gwt_animation_client_Animation$1_2_classLit = createForClass('com.google.gwt.animation.client', 'Animation/1', 323);
defineClass(455, 1, {});
var instance_0;
var Lcom_google_gwt_animation_client_AnimationScheduler_2_classLit = createForClass('com.google.gwt.animation.client', 'AnimationScheduler', 455);
defineClass(123, 1, {123:1});
var Lcom_google_gwt_animation_client_AnimationScheduler$AnimationHandle_2_classLit = createForClass('com.google.gwt.animation.client', 'AnimationScheduler/AnimationHandle', 123);
function AnimationSchedulerImplStandard(){
}

function cancelImpl(holder){
  $wnd.cancelAnimationFrame(holder.id);
}

function requestImpl(cb, element){
  var callback = $entry(function(){
    var time = Date.now();
    cb.execute(time);
  }
  );
  var handle = $wnd.requestAnimationFrame(callback, element);
  return {id:handle};
}

defineClass(385, 455, {}, AnimationSchedulerImplStandard);
_.requestAnimationFrame_0 = function requestAnimationFrame_0(callback, element){
  var handle;
  handle = requestImpl(callback, element);
  return new AnimationSchedulerImplStandard$1(handle);
}
;
var Lcom_google_gwt_animation_client_AnimationSchedulerImplStandard_2_classLit = createForClass('com.google.gwt.animation.client', 'AnimationSchedulerImplStandard', 385);
function AnimationSchedulerImplStandard$1(val$handle){
  this.val$handle2 = val$handle;
}

defineClass(386, 123, {123:1}, AnimationSchedulerImplStandard$1);
_.cancel = function cancel(){
  cancelImpl(this.val$handle2);
}
;
var Lcom_google_gwt_animation_client_AnimationSchedulerImplStandard$1_2_classLit = createForClass('com.google.gwt.animation.client', 'AnimationSchedulerImplStandard/1', 386);
function $cancelAnimationFrame(this$static, requestId){
  $remove_10(this$static.animationRequests, requestId);
  this$static.animationRequests.array.length == 0 && $cancel_0(this$static.timer);
}

function $updateAnimations(this$static){
  var curAnimations, duration, requestId, requestId$array, requestId$index, requestId$max;
  curAnimations = initUnidimensionalArray(Lcom_google_gwt_animation_client_AnimationSchedulerImplTimer$AnimationHandleImpl_2_classLit, {417:1, 3:1}, 124, this$static.animationRequests.array.length, 0, 1);
  curAnimations = castTo($toArray(this$static.animationRequests, curAnimations), 417);
  duration = new Duration;
  for (requestId$array = curAnimations , requestId$index = 0 , requestId$max = requestId$array.length; requestId$index < requestId$max; ++requestId$index) {
    requestId = requestId$array[requestId$index];
    $remove_10(this$static.animationRequests, requestId);
    $execute(requestId.callback, duration.start_0);
  }
  this$static.animationRequests.array.length > 0 && $schedule(this$static.timer, $wnd.Math.max(5, 16 - (Date.now() - duration.start_0)));
}

function AnimationSchedulerImplTimer(){
  this.animationRequests = new ArrayList;
  this.timer = new AnimationSchedulerImplTimer$1(this);
}

defineClass(387, 455, {}, AnimationSchedulerImplTimer);
_.requestAnimationFrame_0 = function requestAnimationFrame_1(callback, element){
  var requestId;
  requestId = new AnimationSchedulerImplTimer$AnimationHandleImpl(this, callback);
  $add_6(this.animationRequests, requestId);
  this.animationRequests.array.length == 1 && $schedule(this.timer, 16);
  return requestId;
}
;
var Lcom_google_gwt_animation_client_AnimationSchedulerImplTimer_2_classLit = createForClass('com.google.gwt.animation.client', 'AnimationSchedulerImplTimer', 387);
function $cancel_0(this$static){
  if (!this$static.timerId) {
    return;
  }
  ++this$static.cancelCounter;
  this$static.isRepeating?clearInterval_0(this$static.timerId.value_0):clearTimeout_0(this$static.timerId.value_0);
  this$static.timerId = null;
}

function $schedule(this$static, delayMillis){
  if (delayMillis < 0) {
    throw toJs(new IllegalArgumentException_0('must be non-negative'));
  }
  !!this$static.timerId && $cancel_0(this$static);
  this$static.isRepeating = false;
  this$static.timerId = valueOf_3(setTimeout_0(createCallback(this$static, this$static.cancelCounter), delayMillis));
}

function Timer(){
}

function clearInterval_0(timerId){
  $wnd.clearInterval(timerId);
}

function clearTimeout_0(timerId){
  $wnd.clearTimeout(timerId);
}

function createCallback(timer, cancelCounter){
  return $entry(function(){
    timer.fire(cancelCounter);
  }
  );
}

function setTimeout_0(func, time){
  return $wnd.setTimeout(func, time);
}

defineClass(155, 1, {});
_.fire = function fire(scheduleCancelCounter){
  if (scheduleCancelCounter != this.cancelCounter) {
    return;
  }
  this.isRepeating || (this.timerId = null);
  this.run();
}
;
_.cancelCounter = 0;
_.isRepeating = false;
_.timerId = null;
var Lcom_google_gwt_user_client_Timer_2_classLit = createForClass('com.google.gwt.user.client', 'Timer', 155);
function AnimationSchedulerImplTimer$1(this$0){
  this.this$01 = this$0;
  Timer.call(this);
}

defineClass(388, 155, {}, AnimationSchedulerImplTimer$1);
_.run = function run(){
  $updateAnimations(this.this$01);
}
;
var Lcom_google_gwt_animation_client_AnimationSchedulerImplTimer$1_2_classLit = createForClass('com.google.gwt.animation.client', 'AnimationSchedulerImplTimer/1', 388);
function AnimationSchedulerImplTimer$AnimationHandleImpl(this$0, callback){
  this.this$01 = this$0;
  this.callback = callback;
}

defineClass(124, 123, {123:1, 124:1}, AnimationSchedulerImplTimer$AnimationHandleImpl);
_.cancel = function cancel_0(){
  $cancelAnimationFrame(this.this$01, this);
}
;
var Lcom_google_gwt_animation_client_AnimationSchedulerImplTimer$AnimationHandleImpl_2_classLit = createForClass('com.google.gwt.animation.client', 'AnimationSchedulerImplTimer/AnimationHandleImpl', 124);
function $onBrowserEvent(this$static, context, parent_0, value_0, event_0, valueUpdater){
  var eventType;
  eventType = ($clinit_DOMImpl() , event_0).type;
  $equals_1('keydown', eventType) && (event_0.keyCode | 0) == 13 && this$static.onEnterKeyDown(context, parent_0, value_0, event_0, valueUpdater);
}

function AbstractCell(consumedEvents){
  var event_0, event$array, event$index, event$max, events;
  events = null;
  if (consumedEvents.length > 0) {
    events = new HashSet;
    for (event$array = consumedEvents , event$index = 0 , event$max = event$array.length; event$index < event$max; ++event$index) {
      event_0 = event$array[event$index];
      $putStringValue(events.map_0, event_0, events);
    }
  }
  !!events && (this.consumedEvents = ($clinit_Collections() , new Collections$UnmodifiableSet(events)));
}

defineClass(302, 1, {});
_.onBrowserEvent = function onBrowserEvent(context, parent_0, value_0, event_0, valueUpdater){
  $onBrowserEvent(this, context, parent_0, value_0, event_0, valueUpdater);
}
;
_.onEnterKeyDown = function onEnterKeyDown(context, parent_0, value_0, event_0, valueUpdater){
}
;
var Lcom_google_gwt_cell_client_AbstractCell_2_classLit = createForClass('com.google.gwt.cell.client', 'AbstractCell', 302);
function $render(this$static, context, data_0, sb){
  data_0 == null?this$static.render(context, null, sb):this$static.render(context, data_0 == null?($clinit_SafeHtmlUtils() , EMPTY_SAFE_HTML):($clinit_SafeHtmlUtils() , new SafeHtmlString(htmlEscape(data_0))), sb);
}

function AbstractSafeHtmlCell(renderer, consumedEvents){
  AbstractCell.call(this, consumedEvents);
  if (!renderer) {
    throw toJs(new IllegalArgumentException_0('renderer == null'));
  }
}

defineClass(154, 302, {});
var Lcom_google_gwt_cell_client_AbstractSafeHtmlCell_2_classLit = createForClass('com.google.gwt.cell.client', 'AbstractSafeHtmlCell', 154);
function $onBrowserEvent_0(parent_0, value_0, event_0, valueUpdater){
  var eventTarget, eventType;
  eventType = ($clinit_DOMImpl() , event_0).type;
  $equals_1('keydown', eventType) && (event_0.keyCode | 0) == 13 && !!valueUpdater && valueUpdater.update_0(value_0);
  if ($equals_1('click', event_0.type)) {
    eventTarget = $eventGetTarget(event_0);
    if (!is_0(eventTarget)) {
      return;
    }
    $isOrHasChild($getFirstChildElement_0(parent_0), eventTarget) && !!valueUpdater && valueUpdater.update_0(value_0);
  }
}

function ButtonCell(){
  ButtonCell_0.call(this, (!instance_3 && (instance_3 = new SimpleSafeHtmlRenderer) , instance_3));
}

function ButtonCell_0(renderer){
  AbstractSafeHtmlCell.call(this, renderer, stampJavaTypeInfo(getClassLiteralForArray(Ljava_lang_String_2_classLit, 1), $intern_2, 2, 6, ['click', 'keydown']));
}

defineClass(115, 154, {}, ButtonCell);
_.onBrowserEvent = function onBrowserEvent_0(context, parent_0, value_0, event_0, valueUpdater){
  $onBrowserEvent_0(parent_0, value_0, event_0, valueUpdater);
}
;
_.onEnterKeyDown = function onEnterKeyDown_0(context, parent_0, value_0, event_0, valueUpdater){
  !!valueUpdater && valueUpdater.update_0(value_0);
}
;
_.render = function render(context, data_0, sb){
  $append_4(sb.sb, '<button type="button" tabindex="-1">');
  !!data_0 && ($append_4(sb.sb, data_0.html) , sb);
  $append_4(sb.sb, '<\/button>');
}
;
var Lcom_google_gwt_cell_client_ButtonCell_2_classLit = createForClass('com.google.gwt.cell.client', 'ButtonCell', 115);
function Cell$Context(index_0, column){
  Cell$Context_0.call(this, index_0, column, 0);
}

function Cell$Context_0(index_0, column, subindex){
  this.index_0 = index_0;
  this.column = column;
  this.subindex = subindex;
}

defineClass(77, 1, {}, Cell$Context, Cell$Context_0);
_.column = 0;
_.index_0 = 0;
_.subindex = 0;
var Lcom_google_gwt_cell_client_Cell$Context_2_classLit = createForClass('com.google.gwt.cell.client', 'Cell/Context', 77);
function TextCell(){
  AbstractSafeHtmlCell.call(this, (!instance_3 && (instance_3 = new SimpleSafeHtmlRenderer) , instance_3), stampJavaTypeInfo(getClassLiteralForArray(Ljava_lang_String_2_classLit, 1), $intern_2, 2, 6, []));
}

defineClass(41, 154, {}, TextCell);
_.render = function render_0(context, value_0, sb){
  !!value_0 && ($append_4(sb.sb, value_0.html) , sb);
}
;
var Lcom_google_gwt_cell_client_TextCell_2_classLit = createForClass('com.google.gwt.cell.client', 'TextCell', 41);
function Duration(){
  this.start_0 = Date.now();
}

defineClass(144, 1, {}, Duration);
_.start_0 = 0;
var Lcom_google_gwt_core_client_Duration_2_classLit = createForClass('com.google.gwt.core.client', 'Duration', 144);
function $addSuppressed(this$static, exception){
  checkCriticalNotNull_0(exception, 'Cannot suppress a null exception.');
  checkCriticalArgument(exception != this$static, 'Exception can not suppress itself.');
  if (this$static.disableSuppression) {
    return;
  }
  this$static.suppressedExceptions == null?(this$static.suppressedExceptions = stampJavaTypeInfo(getClassLiteralForArray(Ljava_lang_Throwable_2_classLit, 1), $intern_2, 6, 0, [exception])):(this$static.suppressedExceptions[this$static.suppressedExceptions.length] = exception);
}

function $fillInStackTrace(this$static){
  this$static.writableStackTrace && this$static.backingJsObject !== '__noinit__' && this$static.initializeBackingError();
  return this$static;
}

function $initCause(this$static, cause){
  checkCriticalState_0(!this$static.cause_0);
  checkCriticalArgument(true, 'Self-causation not permitted');
  this$static.cause_0 = cause;
  return this$static;
}

function $linkBack(this$static, error){
  if (error instanceof Object) {
    try {
      error.__java$exception = this$static;
      if (navigator.userAgent.toLowerCase().indexOf('msie') != -1 && $doc.documentMode < 9) {
        return;
      }
      var throwable = this$static;
      Object.defineProperties(error, {cause:{get:function(){
        var cause = throwable.getCause();
        return cause && cause.getBackingJsObject();
      }
      }, suppressed:{get:function(){
        return throwable.getBackingSuppressed();
      }
      }});
    }
     catch (ignored) {
    }
  }
}

function $setBackingJsObject(this$static, backingJsObject){
  this$static.backingJsObject = backingJsObject;
  $linkBack(this$static, backingJsObject);
}

function $toString(this$static, message){
  var className;
  className = $getName(this$static.___clazz);
  return message == null?className:className + ': ' + message;
}

function Throwable(message, cause){
  this.cause_0 = cause;
  this.detailMessage = message;
  $fillInStackTrace(this);
  this.initializeBackingError();
}

function fixIE(e){
  if (!('stack' in e)) {
    try {
      throw e;
    }
     catch (ignored) {
    }
  }
  return e;
}

defineClass(6, 1, {3:1, 6:1});
_.createError = function createError(msg){
  return new Error(msg);
}
;
_.getBackingJsObject = function getBackingJsObject(){
  return this.backingJsObject;
}
;
_.getBackingSuppressed = function getBackingSuppressed(){
  var i, result, suppressed;
  suppressed = (this.suppressedExceptions == null && (this.suppressedExceptions = initUnidimensionalArray(Ljava_lang_Throwable_2_classLit, $intern_2, 6, 0, 0, 1)) , this.suppressedExceptions);
  result = initUnidimensionalArray(Ljava_lang_Object_2_classLit, $intern_2, 1, suppressed.length, 5, 1);
  for (i = 0; i < suppressed.length; i++) {
    result[i] = suppressed[i].backingJsObject;
  }
  return result;
}
;
_.getCause = function getCause(){
  return this.cause_0;
}
;
_.getMessage = function getMessage(){
  return this.detailMessage;
}
;
_.initializeBackingError = function initializeBackingError(){
  $setBackingJsObject(this, fixIE(this.createError($toString(this, this.detailMessage))));
  captureStackTrace(this);
}
;
_.toString_0 = function toString_1(){
  return $toString(this, this.getMessage());
}
;
_.backingJsObject = '__noinit__';
_.disableSuppression = false;
_.writableStackTrace = true;
var Ljava_lang_Throwable_2_classLit = createForClass('java.lang', 'Throwable', 6);
function Exception(message){
  this.detailMessage = message;
  $fillInStackTrace(this);
  this.initializeBackingError();
}

defineClass(60, 6, {3:1, 6:1});
var Ljava_lang_Exception_2_classLit = createForClass('java.lang', 'Exception', 60);
function RuntimeException(){
  $fillInStackTrace(this);
  this.initializeBackingError();
}

function RuntimeException_0(message){
  Exception.call(this, message);
}

function RuntimeException_1(message, cause){
  Throwable.call(this, message, cause);
}

function RuntimeException_2(cause){
  this.detailMessage = !cause?null:$toString(cause, cause.getMessage());
  this.cause_0 = cause;
  $fillInStackTrace(this);
  this.initializeBackingError();
}

defineClass(7, 60, $intern_3, RuntimeException_0, RuntimeException_2);
var Ljava_lang_RuntimeException_2_classLit = createForClass('java.lang', 'RuntimeException', 7);
defineClass(106, 7, $intern_3);
var Ljava_lang_JsException_2_classLit = createForClass('java.lang', 'JsException', 106);
defineClass(174, 106, $intern_3);
var Lcom_google_gwt_core_client_impl_JavaScriptExceptionBase_2_classLit = createForClass('com.google.gwt.core.client.impl', 'JavaScriptExceptionBase', 174);
function $clinit_JavaScriptException(){
  $clinit_JavaScriptException = emptyMethod;
  NOT_SET = new Object_0;
}

function $ensureInit(this$static){
  var exception;
  if (this$static.message_0 == null) {
    exception = maskUndefined(this$static.e) === maskUndefined(NOT_SET)?null:this$static.e;
    this$static.name_0 = exception == null?'null':instanceOfJso(exception)?getExceptionName0(castToJso(exception)):instanceOfString(exception)?'String':$getName(getClass__Ljava_lang_Class___devirtual$(exception));
    this$static.description = this$static.description + ': ' + (instanceOfJso(exception)?getExceptionDescription0(castToJso(exception)):exception + '');
    this$static.message_0 = '(' + this$static.name_0 + ') ' + this$static.description;
  }
}

function JavaScriptException(e){
  $clinit_JavaScriptException();
  $fillInStackTrace(this);
  this.backingJsObject = e;
  $linkBack(this, e);
  this.detailMessage = e == null?'null':toString_8(e);
  this.description = '';
  this.e = e;
  this.description = '';
}

function getExceptionDescription0(e){
  return e == null?null:e.message;
}

function getExceptionName0(e){
  return e == null?null:e.name;
}

defineClass(62, 174, {62:1, 3:1, 7:1, 6:1}, JavaScriptException);
_.getMessage = function getMessage_0(){
  return $ensureInit(this) , this.message_0;
}
;
_.getThrown = function getThrown(){
  return maskUndefined(this.e) === maskUndefined(NOT_SET)?null:this.e;
}
;
var NOT_SET;
var Lcom_google_gwt_core_client_JavaScriptException_2_classLit = createForClass('com.google.gwt.core.client', 'JavaScriptException', 62);
var Lcom_google_gwt_core_client_JavaScriptObject_2_classLit = createForClass('com.google.gwt.core.client', 'JavaScriptObject$', 0);
function $push(this$static, value_0){
  this$static[this$static.length] = value_0;
}

function $push_0(this$static, value_0){
  this$static[this$static.length] = value_0;
}

function safeEval(json){
  try {
    return JSON.parse(json);
  }
   catch (e) {
    return throwIllegalArgumentException('Error parsing JSON: ' + e, json);
  }
}

function throwIllegalArgumentException(message, data_0){
  throw toJs(new IllegalArgumentException_0(message + '\n' + data_0));
}

defineClass(418, 1, {});
var Lcom_google_gwt_core_client_Scheduler_2_classLit = createForClass('com.google.gwt.core.client', 'Scheduler', 418);
function $clinit_Impl(){
  $clinit_Impl = emptyMethod;
  !!($clinit_StackTraceCreator() , collector);
}

function apply_0(jsFunction, thisObj, args){
  return jsFunction.apply(thisObj, args);
  var __0;
}

function enter(){
  var now_0;
  if (entryDepth != 0) {
    now_0 = Date.now();
    if (now_0 - watchdogEntryDepthLastScheduled > 2000) {
      watchdogEntryDepthLastScheduled = now_0;
      watchdogEntryDepthTimerId = $wnd.setTimeout(watchdogEntryDepthRun, 10);
    }
  }
  if (entryDepth++ == 0) {
    $flushEntryCommands(($clinit_SchedulerImpl() , INSTANCE));
    return true;
  }
  return false;
}

function entry_0(jsFunction){
  $clinit_Impl();
  return function(){
    return entry0(jsFunction, this, arguments);
    var __0;
  }
  ;
}

function entry0(jsFunction, thisObj, args){
  var initialEntry;
  initialEntry = enter();
  try {
    return apply_0(jsFunction, thisObj, args);
  }
   finally {
    exit(initialEntry);
  }
}

function exit(initialEntry){
  initialEntry && $flushFinallyCommands(($clinit_SchedulerImpl() , INSTANCE));
  --entryDepth;
  if (initialEntry) {
    if (watchdogEntryDepthTimerId != -1) {
      watchdogEntryDepthCancel(watchdogEntryDepthTimerId);
      watchdogEntryDepthTimerId = -1;
    }
  }
}

function getModuleBaseURL(){
  $clinit_Impl();
  var key = '__gwtDevModeHook:' + $moduleName + ':moduleBase';
  var global_0 = $wnd || self;
  return global_0[key] || $moduleBase;
}

function reportToBrowser(e){
  $clinit_Impl();
  $wnd.setTimeout(function(){
    throw e;
  }
  , 0);
}

function watchdogEntryDepthCancel(timerId){
  $wnd.clearTimeout(timerId);
}

function watchdogEntryDepthRun(){
  entryDepth != 0 && (entryDepth = 0);
  watchdogEntryDepthTimerId = -1;
}

var entryDepth = 0, watchdogEntryDepthLastScheduled = 0, watchdogEntryDepthTimerId = -1;
function $clinit_SchedulerImpl(){
  $clinit_SchedulerImpl = emptyMethod;
  INSTANCE = new SchedulerImpl;
}

function $flushEntryCommands(this$static){
  var oldQueue, rescheduled;
  if (this$static.entryCommands) {
    rescheduled = null;
    do {
      oldQueue = this$static.entryCommands;
      this$static.entryCommands = null;
      rescheduled = runScheduledTasks(oldQueue, rescheduled);
    }
     while (this$static.entryCommands);
    this$static.entryCommands = rescheduled;
  }
}

function $flushFinallyCommands(this$static){
  var oldQueue, rescheduled;
  if (this$static.finallyCommands) {
    rescheduled = null;
    do {
      oldQueue = this$static.finallyCommands;
      this$static.finallyCommands = null;
      rescheduled = runScheduledTasks(oldQueue, rescheduled);
    }
     while (this$static.finallyCommands);
    this$static.finallyCommands = rescheduled;
  }
}

function $flushPostEventPumpCommands(this$static){
  var oldDeferred;
  if (this$static.deferredCommands) {
    oldDeferred = this$static.deferredCommands;
    this$static.deferredCommands = null;
    !this$static.incrementalCommands && (this$static.incrementalCommands = []);
    runScheduledTasks(oldDeferred, this$static.incrementalCommands);
  }
  !!this$static.incrementalCommands && (this$static.incrementalCommands = $runRepeatingTasks(this$static.incrementalCommands));
}

function $isWorkQueued(this$static){
  return !!this$static.deferredCommands || !!this$static.incrementalCommands;
}

function $maybeSchedulePostEventPumpCommands(this$static){
  if (!this$static.shouldBeRunning) {
    this$static.shouldBeRunning = true;
    !this$static.flusher && (this$static.flusher = new SchedulerImpl$Flusher(this$static));
    scheduleFixedDelayImpl(this$static.flusher, 1);
    !this$static.rescue && (this$static.rescue = new SchedulerImpl$Rescuer(this$static));
    scheduleFixedDelayImpl(this$static.rescue, 50);
  }
}

function $runRepeatingTasks(tasks){
  var canceledSomeTasks, duration, executedSomeTask, i, length_0, newTasks, t;
  length_0 = tasks.length;
  if (length_0 == 0) {
    return null;
  }
  canceledSomeTasks = false;
  duration = new Duration;
  while (Date.now() - duration.start_0 < 16) {
    executedSomeTask = false;
    for (i = 0; i < length_0; i++) {
      t = tasks[i];
      if (!t) {
        continue;
      }
      executedSomeTask = true;
      if (!t[0].execute_0()) {
        tasks[i] = null;
        canceledSomeTasks = true;
      }
    }
    if (!executedSomeTask) {
      break;
    }
  }
  if (canceledSomeTasks) {
    newTasks = [];
    for (i = 0; i < length_0; i++) {
      !!tasks[i] && (newTasks[newTasks.length] = tasks[i] , undefined);
    }
    return newTasks.length == 0?null:newTasks;
  }
   else {
    return tasks;
  }
}

function $scheduleDeferred(this$static, cmd){
  this$static.deferredCommands = push_0(this$static.deferredCommands, [cmd, false]);
  $maybeSchedulePostEventPumpCommands(this$static);
}

function $scheduleFinally(this$static, cmd){
  this$static.finallyCommands = push_0(this$static.finallyCommands, [cmd, false]);
}

function SchedulerImpl(){
}

function execute_0(cmd){
  return cmd.execute_0();
}

function push_0(queue, task){
  !queue && (queue = []);
  queue[queue.length] = task;
  return queue;
}

function runScheduledTasks(tasks, rescheduled){
  var e, i, j, t;
  for (i = 0 , j = tasks.length; i < j; i++) {
    t = tasks[i];
    try {
      t[1]?t[0].execute_0() && (rescheduled = push_0(rescheduled, t)):t[0].execute_1();
    }
     catch ($e0) {
      $e0 = toJava($e0);
      if (instanceOf($e0, 6)) {
        e = $e0;
        $clinit_Impl();
        reportToBrowser(instanceOf(e, 62)?castTo(e, 62).getThrown():e);
      }
       else 
        throw toJs($e0);
    }
  }
  return rescheduled;
}

function scheduleFixedDelayImpl(cmd, delayMs){
  $clinit_SchedulerImpl();
  function callback(){
    var ret = $entry(execute_0)(cmd);
    ret && $wnd.setTimeout(callback, delayMs);
  }

  $wnd.setTimeout(callback, delayMs);
}

defineClass(229, 418, {}, SchedulerImpl);
_.flushRunning = false;
_.shouldBeRunning = false;
var INSTANCE;
var Lcom_google_gwt_core_client_impl_SchedulerImpl_2_classLit = createForClass('com.google.gwt.core.client.impl', 'SchedulerImpl', 229);
function SchedulerImpl$Flusher(this$0){
  this.this$01 = this$0;
}

defineClass(230, 1, {}, SchedulerImpl$Flusher);
_.execute_0 = function execute_1(){
  this.this$01.flushRunning = true;
  $flushPostEventPumpCommands(this.this$01);
  this.this$01.flushRunning = false;
  return this.this$01.shouldBeRunning = $isWorkQueued(this.this$01);
}
;
var Lcom_google_gwt_core_client_impl_SchedulerImpl$Flusher_2_classLit = createForClass('com.google.gwt.core.client.impl', 'SchedulerImpl/Flusher', 230);
function SchedulerImpl$Rescuer(this$0){
  this.this$01 = this$0;
}

defineClass(231, 1, {}, SchedulerImpl$Rescuer);
_.execute_0 = function execute_2(){
  this.this$01.flushRunning && scheduleFixedDelayImpl(this.this$01.flusher, 1);
  return this.this$01.shouldBeRunning;
}
;
var Lcom_google_gwt_core_client_impl_SchedulerImpl$Rescuer_2_classLit = createForClass('com.google.gwt.core.client.impl', 'SchedulerImpl/Rescuer', 231);
function $clinit_StackTraceCreator(){
  $clinit_StackTraceCreator = emptyMethod;
  var c, enforceLegacy;
  enforceLegacy = !supportsErrorStack();
  c = new StackTraceCreator$CollectorModernNoSourceMap;
  collector = enforceLegacy?new StackTraceCreator$CollectorLegacy:c;
}

function captureStackTrace(error){
  $clinit_StackTraceCreator();
  collector.collect(error);
}

function extractFunctionName(fnName){
  var fnRE = /function(?:\s+([\w$]+))?\s*\(/;
  var match_0 = fnRE.exec(fnName);
  return match_0 && match_0[1] || 'anonymous';
}

function supportsErrorStack(){
  if (Error.stackTraceLimit > 0) {
    $wnd.Error.stackTraceLimit = Error.stackTraceLimit = 64;
    return true;
  }
  return 'stack' in new Error;
}

var collector;
defineClass(430, 1, {});
var Lcom_google_gwt_core_client_impl_StackTraceCreator$Collector_2_classLit = createForClass('com.google.gwt.core.client.impl', 'StackTraceCreator/Collector', 430);
function StackTraceCreator$CollectorLegacy(){
}

defineClass(175, 430, {}, StackTraceCreator$CollectorLegacy);
_.collect = function collect(error){
  var seen = {}, name_1;
  var fnStack = [];
  error['fnStack'] = fnStack;
  var callee = arguments.callee.caller;
  while (callee) {
    var name_0 = ($clinit_StackTraceCreator() , callee.name || (callee.name = extractFunctionName(callee.toString())));
    fnStack.push(name_0);
    var keyName = ':' + name_0;
    var withThisName = seen[keyName];
    if (withThisName) {
      var i, j;
      for (i = 0 , j = withThisName.length; i < j; i++) {
        if (withThisName[i] === callee) {
          return;
        }
      }
    }
    (withThisName || (seen[keyName] = [])).push(callee);
    callee = callee.caller;
  }
}
;
var Lcom_google_gwt_core_client_impl_StackTraceCreator$CollectorLegacy_2_classLit = createForClass('com.google.gwt.core.client.impl', 'StackTraceCreator/CollectorLegacy', 175);
defineClass(431, 430, {});
_.collect = function collect_0(error){
}
;
var Lcom_google_gwt_core_client_impl_StackTraceCreator$CollectorModern_2_classLit = createForClass('com.google.gwt.core.client.impl', 'StackTraceCreator/CollectorModern', 431);
function StackTraceCreator$CollectorModernNoSourceMap(){
}

defineClass(176, 431, {}, StackTraceCreator$CollectorModernNoSourceMap);
var Lcom_google_gwt_core_client_impl_StackTraceCreator$CollectorModernNoSourceMap_2_classLit = createForClass('com.google.gwt.core.client.impl', 'StackTraceCreator/CollectorModernNoSourceMap', 176);
function $html(this$static, html){
  $html_0(this$static.delegate_0, html);
  return this$static.returnBuilder;
}

defineClass(372, 1, {});
_.html_0 = function html_0(html){
  return $html(this, html);
}
;
_.isEndTagForbidden = false;
var Lcom_google_gwt_dom_builder_shared_AbstractElementBuilderBase_2_classLit = createForClass('com.google.gwt.dom.builder.shared', 'AbstractElementBuilderBase', 372);
defineClass(454, 1, {});
var Lcom_google_gwt_dom_builder_shared_ElementBuilderFactory_2_classLit = createForClass('com.google.gwt.dom.builder.shared', 'ElementBuilderFactory', 454);
function $assertCanAddStylePropertyImpl(this$static){
  $assertStartTagOpen(this$static, 'Style properties cannot be added after appending HTML or adding a child element.');
  if (this$static.isStyleClosed) {
    throw toJs(new IllegalStateException_0('Style properties must be added at the same time. If you already added style properties, you cannot add more after adding non-style attributes.'));
  }
  if (!this$static.isStyleOpen) {
    this$static.isStyleOpen = true;
    $append_4(this$static.sb, ' style="');
  }
}

function $assertEndTagNotForbidden(this$static, operation){
  if ($peek(this$static.stack_0).builder.isEndTagForbidden) {
    throw toJs(new UnsupportedOperationException_0($peek(this$static.stack_0).tagName_0 + ' does not support ' + operation));
  }
}

function $assertStartTagOpen(this$static, message){
  if (!this$static.isStartTagOpen) {
    throw toJs(new IllegalStateException_0(message));
  }
}

function $assertValidTagName(tagName){
  if (!$test(HTML_TAG_REGEX, tagName)) {
    throw toJs(new IllegalArgumentException_0('The specified tag name is invalid: ' + tagName));
  }
}

function $end(this$static){
  $endImpl(this$static, $peek(this$static.stack_0).tagName_0);
}

function $end_0(this$static, tagName){
  var topItem;
  topItem = $peek(this$static.stack_0).tagName_0;
  if (!$equalsIgnoreCase(topItem, tagName)) {
    throw toJs(new IllegalStateException_0('Specified tag "' + tagName + '" does not match the current element "' + topItem + '"'));
  }
  $endImpl(this$static, topItem);
}

function $endAllTags(this$static){
  while (this$static.stack_0.top_0) {
    $endImpl(this$static, $peek(this$static.stack_0).tagName_0);
  }
}

function $endImpl(this$static, tagName){
  $maybeCloseStartTag(this$static);
  $peek(this$static.stack_0).builder.isEndTagForbidden?$append_4(this$static.sb, ' />'):$append_4($append_4($append_4(this$static.sb, '<\/'), tagName), '>');
  this$static.isStartTagOpen = false;
  this$static.isStyleClosed = true;
  $pop(this$static.stack_0);
  this$static.isHtmlOrTextAdded = false;
}

function $endStyle(this$static){
  if (!this$static.isStyleOpen) {
    throw toJs(new IllegalStateException_0("Attempting to close a style attribute, but the style attribute isn't open"));
  }
  $maybeCloseStyleAttribute(this$static);
}

function $html_0(this$static, html){
  $assertStartTagOpen(this$static, 'html cannot be set on an element that already contains other content or elements.');
  $maybeCloseStartTag(this$static);
  $assertEndTagNotForbidden(this$static, 'html');
  this$static.isHtmlOrTextAdded = true;
  $append_4(this$static.sb, html.html);
}

function $maybeCloseStartTag(this$static){
  $maybeCloseStyleAttribute(this$static);
  if (this$static.isStartTagOpen) {
    this$static.isStartTagOpen = false;
    $peek(this$static.stack_0).builder.isEndTagForbidden || $append_4(this$static.sb, '>');
  }
}

function $maybeCloseStyleAttribute(this$static){
  if (this$static.isStyleOpen) {
    this$static.isStyleOpen = false;
    this$static.isStyleClosed = true;
    $append_4(this$static.sb, '"');
  }
}

function $onStart(this$static, tagName, builder){
  if (this$static.isEmpty) {
    this$static.isEmpty = false;
  }
   else if (!this$static.stack_0.top_0) {
    throw toJs(new IllegalStateException_0('You can only build one top level element.'));
  }
   else {
    $assertEndTagNotForbidden(this$static, 'child elements');
    if ($peek(this$static.stack_0).builder.isEndTagForbidden) {
      throw toJs(new UnsupportedOperationException_0($peek(this$static.stack_0).tagName_0 + ' does not support child elements.'));
    }
  }
  if (this$static.isHtmlOrTextAdded) {
    throw toJs(new IllegalStateException_0('Cannot append an element after setting text of html.'));
  }
  $assertValidTagName(tagName);
  $maybeCloseStartTag(this$static);
  $push_1(this$static.stack_0, builder, tagName);
  this$static.isStartTagOpen = true;
  this$static.isStyleOpen = false;
  this$static.isStyleClosed = false;
  this$static.isHtmlOrTextAdded = false;
}

defineClass(374, 1, {});
_.isEmpty = true;
_.isHtmlOrTextAdded = false;
_.isStartTagOpen = false;
_.isStyleClosed = false;
_.isStyleOpen = false;
var HTML_TAG_REGEX;
var Lcom_google_gwt_dom_builder_shared_ElementBuilderImpl_2_classLit = createForClass('com.google.gwt.dom.builder.shared', 'ElementBuilderImpl', 374);
function $assertNotEmpty(this$static){
  if (!this$static.top_0) {
    throw toJs(new IllegalStateException_0('There are no elements on the stack.'));
  }
}

function $peek(this$static){
  $assertNotEmpty(this$static);
  return this$static.top_0;
}

function $pop(this$static){
  var toRet;
  $assertNotEmpty(this$static);
  toRet = this$static.top_0;
  this$static.top_0 = this$static.top_0.next_0;
  --this$static.size_0;
  return toRet;
}

function $push_1(this$static, builder, tagName){
  var node;
  node = new ElementBuilderImpl$StackNode(tagName, builder);
  node.next_0 = this$static.top_0;
  this$static.top_0 = node;
  ++this$static.size_0;
}

function ElementBuilderImpl$FastPeekStack(){
}

defineClass(376, 1, {}, ElementBuilderImpl$FastPeekStack);
_.size_0 = 0;
var Lcom_google_gwt_dom_builder_shared_ElementBuilderImpl$FastPeekStack_2_classLit = createForClass('com.google.gwt.dom.builder.shared', 'ElementBuilderImpl/FastPeekStack', 376);
function ElementBuilderImpl$StackNode(tagName, builder){
  this.builder = builder;
  this.tagName_0 = tagName;
}

defineClass(375, 1, {}, ElementBuilderImpl$StackNode);
var Lcom_google_gwt_dom_builder_shared_ElementBuilderImpl$StackNode_2_classLit = createForClass('com.google.gwt.dom.builder.shared', 'ElementBuilderImpl/StackNode', 375);
function HtmlBuilderFactory(){
}

defineClass(120, 454, {}, HtmlBuilderFactory);
var instance_1;
var Lcom_google_gwt_dom_builder_shared_HtmlBuilderFactory_2_classLit = createForClass('com.google.gwt.dom.builder.shared', 'HtmlBuilderFactory', 120);
function $asSafeHtml(this$static){
  $endAllTags(this$static);
  return $clinit_SafeHtmlUtils() , new SafeHtmlString(this$static.sb.string);
}

function $attribute(this$static, name_0, value_0){
  $trustedAttribute(this$static, htmlEscape(name_0), value_0);
}

function $attribute_0(this$static, name_0, value_0){
  $trustedAttribute_0(this$static, htmlEscape(name_0), value_0);
}

function $startDiv(this$static){
  $trustedStart(this$static, 'div', this$static.divBuilder);
  return this$static.divBuilder;
}

function $startTD(this$static){
  $trustedStart(this$static, 'td', this$static.tableCellBuilder);
  return this$static.tableCellBuilder;
}

function $startTH(this$static){
  $trustedStart(this$static, 'th', this$static.tableCellBuilder);
  return this$static.tableCellBuilder;
}

function $startTR(this$static){
  $trustedStart(this$static, 'tr', this$static.tableRowBuilder);
  return this$static.tableRowBuilder;
}

function $startTableSection(this$static, tagName){
  !this$static.tableSectionBuilder && (this$static.tableSectionBuilder = new HtmlTableSectionBuilder(this$static));
  $trustedStart(this$static, tagName, this$static.tableSectionBuilder);
  return this$static.tableSectionBuilder;
}

function $styleProperty(this$static, style){
  $assertCanAddStylePropertyImpl(this$static);
  $append_4(this$static.sb, style.css);
  return this$static.stylesBuilder;
}

function $trustedAttribute(this$static, name_0, value_0){
  $assertStartTagOpen(this$static, 'Attributes cannot be added after appending HTML or adding a child element.');
  $maybeCloseStyleAttribute(this$static);
  $append_4($append_2($append_4($append_4($append_4(this$static.sb, ' '), name_0), '="'), value_0), '"');
}

function $trustedAttribute_0(this$static, name_0, value_0){
  $assertStartTagOpen(this$static, 'Attributes cannot be added after appending HTML or adding a child element.');
  $maybeCloseStyleAttribute(this$static);
  $append_4($append_4($append_4($append_4($append_4(this$static.sb, ' '), name_0), '="'), htmlEscape(value_0)), '"');
}

function $trustedStart(this$static, tagName, builder){
  $onStart(this$static, tagName, builder);
  $append_4($append_4(this$static.sb, '<'), tagName);
}

function HtmlBuilderImpl(){
  this.stack_0 = new ElementBuilderImpl$FastPeekStack;
  !HTML_TAG_REGEX && (HTML_TAG_REGEX = new RegExp('^[a-z][a-z0-9]*$', 'i'));
  this.divBuilder = new HtmlDivBuilder(this);
  new HtmlElementBuilder(this);
  new HtmlInputBuilder(this);
  new HtmlLIBuilder(this);
  new HtmlOptionBuilder(this);
  new HtmlSpanBuilder(this);
  this.stylesBuilder = new HtmlStylesBuilder(this);
  this.tableCellBuilder = new HtmlTableCellBuilder(this);
  this.tableRowBuilder = new HtmlTableRowBuilder(this);
  this.sb = new StringBuilder;
}

defineClass(121, 374, {}, HtmlBuilderImpl);
var Lcom_google_gwt_dom_builder_shared_HtmlBuilderImpl_2_classLit = createForClass('com.google.gwt.dom.builder.shared', 'HtmlBuilderImpl', 121);
function $attribute_1(this$static, name_0, value_0){
  $attribute(this$static.delegate, name_0, value_0);
  return this$static.returnBuilder;
}

function $className(this$static, className){
  return $trustedAttribute_0(this$static.delegate, 'class', className) , this$static.returnBuilder;
}

function HtmlElementBuilderBase(delegate){
  HtmlElementBuilderBase_0.call(this, delegate, false);
}

function HtmlElementBuilderBase_0(delegate, isEndTagForbidden){
  this.delegate_0 = delegate;
  this.isEndTagForbidden = isEndTagForbidden;
  this.returnBuilder = this;
  this.delegate = delegate;
}

defineClass(52, 372, {});
var Lcom_google_gwt_dom_builder_shared_HtmlElementBuilderBase_2_classLit = createForClass('com.google.gwt.dom.builder.shared', 'HtmlElementBuilderBase', 52);
function HtmlDivBuilder(delegate){
  HtmlElementBuilderBase.call(this, delegate);
}

defineClass(403, 52, {}, HtmlDivBuilder);
var Lcom_google_gwt_dom_builder_shared_HtmlDivBuilder_2_classLit = createForClass('com.google.gwt.dom.builder.shared', 'HtmlDivBuilder', 403);
function HtmlElementBuilder(delegate){
  HtmlElementBuilderBase.call(this, delegate);
}

defineClass(404, 52, {}, HtmlElementBuilder);
var Lcom_google_gwt_dom_builder_shared_HtmlElementBuilder_2_classLit = createForClass('com.google.gwt.dom.builder.shared', 'HtmlElementBuilder', 404);
function HtmlInputBuilder(delegate){
  HtmlElementBuilderBase_0.call(this, delegate, true);
}

defineClass(405, 52, {}, HtmlInputBuilder);
var Lcom_google_gwt_dom_builder_shared_HtmlInputBuilder_2_classLit = createForClass('com.google.gwt.dom.builder.shared', 'HtmlInputBuilder', 405);
function HtmlLIBuilder(delegate){
  HtmlElementBuilderBase.call(this, delegate);
}

defineClass(406, 52, {}, HtmlLIBuilder);
var Lcom_google_gwt_dom_builder_shared_HtmlLIBuilder_2_classLit = createForClass('com.google.gwt.dom.builder.shared', 'HtmlLIBuilder', 406);
function HtmlOptionBuilder(delegate){
  HtmlElementBuilderBase.call(this, delegate);
}

defineClass(407, 52, {}, HtmlOptionBuilder);
var Lcom_google_gwt_dom_builder_shared_HtmlOptionBuilder_2_classLit = createForClass('com.google.gwt.dom.builder.shared', 'HtmlOptionBuilder', 407);
function HtmlSpanBuilder(delegate){
  HtmlElementBuilderBase.call(this, delegate);
}

defineClass(408, 52, {}, HtmlSpanBuilder);
var Lcom_google_gwt_dom_builder_shared_HtmlSpanBuilder_2_classLit = createForClass('com.google.gwt.dom.builder.shared', 'HtmlSpanBuilder', 408);
function $marginTop(this$static, value_0){
  return $styleProperty(this$static.delegate, new SafeStylesString('margin-top:' + value_0 + 'px' + ';'));
}

function $paddingLeft(this$static, value_0){
  return $styleProperty(this$static.delegate, new SafeStylesString('padding-left:' + value_0 + 'px' + ';'));
}

function $paddingRight(this$static, value_0){
  return $styleProperty(this$static.delegate, new SafeStylesString('padding-right:' + value_0 + 'px' + ';'));
}

function $position(this$static, value_0){
  return $styleProperty(this$static.delegate, new SafeStylesString('position:' + value_0.getCssName() + ';'));
}

function $trustedProperty(this$static, name_0){
  name_0 = toHyphenatedForm(name_0);
  return $styleProperty(this$static.delegate, new SafeStylesString(name_0 + ':' + '1' + ';'));
}

function HtmlStylesBuilder(delegate){
  this.delegate = delegate;
}

function toHyphenatedForm(name_0){
  var hyphenated, matches, word;
  if (!camelCaseWord) {
    camelCaseMap = new HashMap;
    camelCaseWord = new RegExp('([A-Za-z])([^A-Z]*)', 'g');
    caseWord = new RegExp('[A-Z]([^A-Z]*)');
  }
  if (name_0.indexOf('-') != -1) {
    return name_0;
  }
  hyphenated = castToString($getStringValue(camelCaseMap, name_0));
  if (hyphenated == null) {
    hyphenated = '';
    while (matches = $exec(camelCaseWord, name_0)) {
      word = matches[0];
      if (!$exec(caseWord, word)) {
        hyphenated += '' + word;
      }
       else {
        hyphenated += '-' + $toLowerCase(matches[1], ($clinit_Locale() , ROOT));
        matches.length > 1 && (hyphenated += '' + matches[2]);
      }
    }
    $putStringValue(camelCaseMap, name_0, hyphenated);
  }
  return hyphenated;
}

defineClass(409, 1, {}, HtmlStylesBuilder);
var camelCaseMap, camelCaseWord, caseWord;
var Lcom_google_gwt_dom_builder_shared_HtmlStylesBuilder_2_classLit = createForClass('com.google.gwt.dom.builder.shared', 'HtmlStylesBuilder', 409);
function $colSpan(this$static, colSpan){
  return $trustedAttribute(this$static.delegate, 'colSpan', colSpan) , castTo(this$static.returnBuilder, 416);
}

function HtmlTableCellBuilder(delegate){
  HtmlElementBuilderBase.call(this, delegate);
}

defineClass(410, 52, {416:1}, HtmlTableCellBuilder);
var Lcom_google_gwt_dom_builder_shared_HtmlTableCellBuilder_2_classLit = createForClass('com.google.gwt.dom.builder.shared', 'HtmlTableCellBuilder', 410);
function $html_1(){
  throw toJs(new UnsupportedOperationException_0('Table row elements do not support setting inner html or text. Use startTD/startTH() instead to append a table cell to the section.'));
}

function HtmlTableRowBuilder(delegate){
  HtmlElementBuilderBase.call(this, delegate);
}

defineClass(400, 52, {}, HtmlTableRowBuilder);
_.html_0 = function html_1(html){
  return $html_1();
}
;
var Lcom_google_gwt_dom_builder_shared_HtmlTableRowBuilder_2_classLit = createForClass('com.google.gwt.dom.builder.shared', 'HtmlTableRowBuilder', 400);
function $html_2(){
  throw toJs(new UnsupportedOperationException_0('Table section elements do not support setting inner html or text. Use startTR() instead to append a table row to the section.'));
}

function HtmlTableSectionBuilder(delegate){
  HtmlElementBuilderBase.call(this, delegate);
}

defineClass(373, 52, {}, HtmlTableSectionBuilder);
_.html_0 = function html_2(html){
  return $html_2();
}
;
var Lcom_google_gwt_dom_builder_shared_HtmlTableSectionBuilder_2_classLit = createForClass('com.google.gwt.dom.builder.shared', 'HtmlTableSectionBuilder', 373);
function $appendChild(this$static, newChild){
  return this$static.appendChild(newChild);
}

function $getChild(this$static, index_0){
  return this$static.childNodes[index_0];
}

function $getParentElement(this$static){
  return $getParentElement_0(($clinit_DOMImpl() , this$static));
}

function $insertBefore(this$static, newChild, refChild){
  return this$static.insertBefore(newChild, refChild);
}

function $isOrHasChild(this$static, child){
  return $isOrHasChild_0(($clinit_DOMImpl() , this$static), child);
}

function $removeChild(this$static, oldChild){
  return this$static.removeChild(oldChild);
}

function is(o){
  try {
    return !!o && !!o.nodeType;
  }
   catch (e) {
    return false;
  }
}

function $addClassName(this$static, className){
  var idx, oldClassName;
  className = trimClassName(className);
  oldClassName = this$static.className || '';
  idx = indexOfName(oldClassName, className);
  if (idx == -1) {
    oldClassName.length > 0?(this$static.className = oldClassName + ' ' + className || '' , undefined):(this$static.className = className || '' , undefined);
    return true;
  }
  return false;
}

function $dispatchEvent(this$static, evt){
  $dispatchEvent_0(($clinit_DOMImpl() , this$static), evt);
}

function $getAbsoluteLeft(this$static){
  return $getAbsoluteLeft_0(($clinit_DOMImpl() , impl), this$static);
}

function $getAbsoluteTop(this$static){
  return $getAbsoluteTop_0(($clinit_DOMImpl() , impl), this$static);
}

function $getFirstChildElement(this$static){
  return $getFirstChildElement_0(($clinit_DOMImpl() , this$static));
}

function $getPropertyInt(this$static, name_0){
  return parseInt(this$static[name_0]) | 0;
}

function $getPropertyString(this$static, name_0){
  return this$static[name_0] == null?null:String(this$static[name_0]);
}

function $getScrollLeft(this$static){
  return $getScrollLeft_1(($clinit_DOMImpl() , this$static));
}

function $getString(this$static){
  return ($clinit_DOMImpl() , this$static).outerHTML;
}

function $removeClassName(this$static, className){
  var begin, end, idx, newClassName, oldStyle;
  className = trimClassName(className);
  oldStyle = this$static.className || '';
  idx = indexOfName(oldStyle, className);
  if (idx != -1) {
    begin = $trim((checkCriticalStringBounds(0, idx, oldStyle.length) , oldStyle.substr(0, idx)));
    end = $trim($substring(oldStyle, idx + className.length));
    begin.length == 0?(newClassName = end):end.length == 0?(newClassName = begin):(newClassName = begin + ' ' + end);
    this$static.className = newClassName || '';
    return true;
  }
  return false;
}

function $setClassName(this$static, className){
  this$static.className = className || '';
}

function $setInnerHTML(this$static, html){
  this$static.innerHTML = html || '';
}

function $setInnerText(this$static, text_0){
  $setInnerText_0(($clinit_DOMImpl() , this$static), text_0);
}

function $setTabIndex(this$static, tabIndex){
  this$static.tabIndex = tabIndex;
}

function indexOfName(nameList, name_0){
  var idx, last, lastPos;
  idx = nameList.indexOf(name_0);
  while (idx != -1) {
    if (idx == 0 || (checkCriticalStringElementIndex(idx - 1, nameList.length) , nameList.charCodeAt(idx - 1) == 32)) {
      last = idx + name_0.length;
      lastPos = nameList.length;
      if (last == lastPos || last < lastPos && (checkCriticalStringElementIndex(last, nameList.length) , nameList.charCodeAt(last) == 32)) {
        break;
      }
    }
    idx = nameList.indexOf(name_0, idx + 1);
  }
  return idx;
}

function is_0(o){
  if (is(o)) {
    return !!o && o.nodeType == 1;
  }
  return false;
}

function trimClassName(className){
  className = $trim(className);
  return className;
}

function $clinit_DOMImpl(){
  $clinit_DOMImpl = emptyMethod;
  impl = new DOMImplWebkit;
}

function $createElement(doc, tag){
  return doc.createElement(tag);
}

function $ensureDocumentScrollingElement(this$static, document_0){
  var scrollingElement;
  scrollingElement = $getDocumentScrollingElement(this$static, document_0);
  return scrollingElement?scrollingElement:document_0.documentElement;
}

function $getAttribute(elem, name_0){
  return elem.getAttribute(name_0) || '';
}

function $getFirstChildElement_0(elem){
  var child = elem.firstChild;
  while (child && child.nodeType != 1)
    child = child.nextSibling;
  return child;
}

function $getNextSiblingElement(elem){
  var sib = elem.nextSibling;
  while (sib && sib.nodeType != 1)
    sib = sib.nextSibling;
  return sib;
}

function $getParentElement_0(node){
  var parent_0 = node.parentNode;
  (!parent_0 || parent_0.nodeType != 1) && (parent_0 = null);
  return parent_0;
}

function $getScrollLeft_0(this$static, doc){
  var scrollingElement;
  return $getScrollLeft((scrollingElement = $getDocumentScrollingElement(this$static, doc) , scrollingElement?scrollingElement:doc.documentElement));
}

function $getScrollTop(this$static, doc){
  var scrollingElement;
  return ((scrollingElement = $getDocumentScrollingElement(this$static, doc) , scrollingElement?scrollingElement:doc.documentElement).scrollTop || 0) | 0;
}

function $selectAdd(select, option, before){
  select.add(option, before);
}

function toInt32(val){
  $clinit_DOMImpl();
  return val | 0;
}

defineClass(448, 1, {});
var impl;
var Lcom_google_gwt_dom_client_DOMImpl_2_classLit = createForClass('com.google.gwt.dom.client', 'DOMImpl', 448);
function $dispatchEvent_0(target, evt){
  target.dispatchEvent(evt);
}

function $getDocumentScrollingElement(this$static, doc){
  if (doc.scrollingElement) {
    return doc.scrollingElement;
  }
  return this$static.getLegacyDocumentScrollingElement(doc);
}

function $isOrHasChild_0(parent_0, child){
  return parent_0.contains(child);
}

function $setInnerText_0(elem, text_0){
  elem.textContent = text_0 || '';
}

defineClass(449, 448, {});
_.getLegacyDocumentScrollingElement = function getLegacyDocumentScrollingElement(doc){
  return $equals_1(doc.compatMode, 'CSS1Compat')?doc.documentElement:doc.body;
}
;
var Lcom_google_gwt_dom_client_DOMImplStandard_2_classLit = createForClass('com.google.gwt.dom.client', 'DOMImplStandard', 449);
function $getAbsoluteLeft_0(this$static, elem){
  var left, rect;
  rect = elem.getBoundingClientRect && elem.getBoundingClientRect();
  left = rect?rect.left + $getScrollLeft_0(this$static, elem.ownerDocument):getAbsoluteLeftUsingOffsets(elem);
  return $clinit_DOMImpl() , left | 0;
}

function $getAbsoluteTop_0(this$static, elem){
  var rect, top_0, top_1;
  rect = elem.getBoundingClientRect && elem.getBoundingClientRect();
  top_0 = rect?rect.top + $getScrollTop(this$static, elem.ownerDocument):getAbsoluteTopUsingOffsets(elem);
  return $clinit_DOMImpl() , top_0 | 0;
}

function $getScrollLeft_1(elem){
  if (!$equalsIgnoreCase('body', ($clinit_DOMImpl() , elem).tagName) && elem.ownerDocument.defaultView.getComputedStyle(elem, '').direction == 'rtl') {
    return toInt32(elem.scrollLeft || 0) - (((elem.scrollWidth || 0) | 0) - (elem.clientWidth | 0));
  }
  return toInt32(elem.scrollLeft || 0);
}

function $getTabIndex(elem){
  return typeof elem.tabIndex != 'undefined'?elem.tabIndex:-1;
}

function getAbsoluteLeftUsingOffsets(elem){
  if (elem.offsetLeft == null) {
    return 0;
  }
  var left = 0;
  var doc = elem.ownerDocument;
  var curr = elem.parentNode;
  if (curr) {
    while (curr.offsetParent) {
      left -= curr.scrollLeft;
      doc.defaultView.getComputedStyle(curr, '').getPropertyValue('direction') == 'rtl' && (left += curr.scrollWidth - curr.clientWidth);
      curr = curr.parentNode;
    }
  }
  while (elem) {
    left += elem.offsetLeft;
    if (doc.defaultView.getComputedStyle(elem, '')['position'] == 'fixed') {
      left += doc.body.scrollLeft;
      return left;
    }
    var parent_0 = elem.offsetParent;
    parent_0 && $wnd.devicePixelRatio && (left += parseInt(doc.defaultView.getComputedStyle(parent_0, '').getPropertyValue('border-left-width')));
    if (parent_0 && parent_0.tagName == 'BODY' && elem.style.position == 'absolute') {
      break;
    }
    elem = parent_0;
  }
  return left;
}

function getAbsoluteTopUsingOffsets(elem){
  if (elem.offsetTop == null) {
    return 0;
  }
  var top_0 = 0;
  var doc = elem.ownerDocument;
  var curr = elem.parentNode;
  if (curr) {
    while (curr.offsetParent) {
      top_0 -= curr.scrollTop;
      curr = curr.parentNode;
    }
  }
  while (elem) {
    top_0 += elem.offsetTop;
    if (doc.defaultView.getComputedStyle(elem, '')['position'] == 'fixed') {
      top_0 += doc.body.scrollTop;
      return top_0;
    }
    var parent_0 = elem.offsetParent;
    parent_0 && $wnd.devicePixelRatio && (top_0 += parseInt(doc.defaultView.getComputedStyle(parent_0, '').getPropertyValue('border-top-width')));
    if (parent_0 && parent_0.tagName == 'BODY' && elem.style.position == 'absolute') {
      break;
    }
    elem = parent_0;
  }
  return top_0;
}

defineClass(450, 449, {});
var Lcom_google_gwt_dom_client_DOMImplStandardBase_2_classLit = createForClass('com.google.gwt.dom.client', 'DOMImplStandardBase', 450);
function $eventGetTarget(evt){
  var target = evt.target;
  target && target.nodeType == 3 && (target = target.parentNode);
  return target;
}

function DOMImplWebkit(){
}

defineClass(320, 450, {}, DOMImplWebkit);
_.getLegacyDocumentScrollingElement = function getLegacyDocumentScrollingElement_0(doc){
  return doc.body;
}
;
var Lcom_google_gwt_dom_client_DOMImplWebkit_2_classLit = createForClass('com.google.gwt.dom.client', 'DOMImplWebkit', 320);
function $createAnchorElement(this$static){
  return ($clinit_DOMImpl() , this$static).createElement('a');
}

function $createColElement(this$static){
  return ($clinit_DOMImpl() , this$static).createElement('col');
}

function $createColGroupElement(this$static){
  return ($clinit_DOMImpl() , this$static).createElement('colgroup');
}

function $createDivElement(this$static){
  return ($clinit_DOMImpl() , this$static).createElement('div');
}

function $createElement_0(this$static, tagName){
  return $createElement(($clinit_DOMImpl() , this$static), tagName);
}

function $createImageElement(this$static){
  return ($clinit_DOMImpl() , this$static).createElement('img');
}

function $createLoadEvent(this$static){
  var evt;
  return evt = ($clinit_DOMImpl() , this$static).createEvent('HTMLEvents') , evt.initEvent('load', false, false) , evt;
}

function $createOptionElement(this$static){
  return ($clinit_DOMImpl() , this$static).createElement('option');
}

function $createPushButtonElement(this$static){
  var e;
  return e = ($clinit_DOMImpl() , this$static).createElement('BUTTON') , e.setAttribute('type', 'button') , e;
}

function $createSelectElement(this$static){
  return ($clinit_DOMImpl() , this$static).createElement('select');
}

function $createStyleElement(this$static){
  return ($clinit_DOMImpl() , this$static).createElement('style');
}

function $createTBodyElement(this$static){
  return ($clinit_DOMImpl() , this$static).createElement('tbody');
}

function $createTDElement(this$static){
  return ($clinit_DOMImpl() , this$static).createElement('td');
}

function $createTRElement(this$static){
  return ($clinit_DOMImpl() , this$static).createElement('tr');
}

function $createTableElement(this$static){
  return ($clinit_DOMImpl() , this$static).createElement('table');
}

function $createTextInputElement(this$static){
  var e;
  return e = ($clinit_DOMImpl() , this$static).createElement('INPUT') , e.type = 'text' , e;
}

function $createUniqueId(this$static){
  !this$static.gwt_uid && (this$static.gwt_uid = 1);
  return 'gwt-uid-' + this$static.gwt_uid++;
}

function $getScrollLeft_2(this$static){
  return $getScrollLeft($ensureDocumentScrollingElement(($clinit_DOMImpl() , impl), this$static));
}

function $getScrollTop_0(this$static){
  return ($ensureDocumentScrollingElement(($clinit_DOMImpl() , impl), this$static).scrollTop || 0) | 0;
}

function $setHeight(this$static, height){
  this$static.height = height;
}

function $setSrc(this$static, src_0){
  this$static.src = src_0;
}

function $setWidth(this$static, width_0){
  this$static.width = width_0;
}

function $getEventTarget(this$static){
  return $eventGetTarget(($clinit_DOMImpl() , this$static));
}

function $getType(this$static){
  return ($clinit_DOMImpl() , this$static).type;
}

function $preventDefault(this$static){
  ($clinit_DOMImpl() , this$static).preventDefault();
}

function $getOptions(this$static){
  return ($clinit_DOMImpl() , this$static).options;
}

function $setSelectedIndex(this$static, index_0){
  this$static.selectedIndex = index_0;
}

function $getProperty(this$static, name_0){
  return ($clinit_DOMImpl() , this$static)[name_0];
}

function Enum(name_0, ordinal){
  this.name_0 = name_0;
  this.ordinal = ordinal;
}

function createValueOfMap(enumConstants){
  var result, value_0, value$array, value$index, value$max;
  result = {};
  for (value$array = enumConstants , value$index = 0 , value$max = value$array.length; value$index < value$max; ++value$index) {
    value_0 = value$array[value$index];
    result[':' + (value_0.name_0 != null?value_0.name_0:'' + value_0.ordinal)] = value_0;
  }
  return result;
}

function valueOf(map_0, name_0){
  var result;
  checkCriticalNotNull(name_0);
  result = map_0[':' + name_0];
  checkCriticalArgument(!!result, 'Enum constant undefined: ' + name_0);
  return result;
}

defineClass(4, 1, {3:1, 5:1, 4:1});
_.equals_0 = function equals_0(other){
  return this === other;
}
;
_.hashCode_1 = function hashCode_1(){
  return getObjectIdentityHashCode(this);
}
;
_.toString_0 = function toString_2(){
  return this.name_0 != null?this.name_0:'' + this.ordinal;
}
;
_.ordinal = 0;
var Ljava_lang_Enum_2_classLit = createForClass('java.lang', 'Enum', 4);
function $clinit_Style$Display(){
  $clinit_Style$Display = emptyMethod;
  NONE = new Style$Display$1;
  BLOCK = new Style$Display$2;
  INLINE = new Style$Display$3;
  INLINE_BLOCK = new Style$Display$4;
  INLINE_TABLE = new Style$Display$5;
  LIST_ITEM = new Style$Display$6;
  RUN_IN = new Style$Display$7;
  TABLE = new Style$Display$8;
  TABLE_CAPTION = new Style$Display$9;
  TABLE_COLUMN_GROUP = new Style$Display$10;
  TABLE_HEADER_GROUP = new Style$Display$11;
  TABLE_FOOTER_GROUP = new Style$Display$12;
  TABLE_ROW_GROUP = new Style$Display$13;
  TABLE_CELL = new Style$Display$14;
  TABLE_COLUMN = new Style$Display$15;
  TABLE_ROW = new Style$Display$16;
  INITIAL = new Style$Display$17;
  FLEX = new Style$Display$18;
  INLINE_FLEX = new Style$Display$19;
}

function Style$Display(enum$name, enum$ordinal){
  Enum.call(this, enum$name, enum$ordinal);
}

function values_0(){
  $clinit_Style$Display();
  return stampJavaTypeInfo(getClassLiteralForArray(Lcom_google_gwt_dom_client_Style$Display_2_classLit, 1), $intern_2, 11, 0, [NONE, BLOCK, INLINE, INLINE_BLOCK, INLINE_TABLE, LIST_ITEM, RUN_IN, TABLE, TABLE_CAPTION, TABLE_COLUMN_GROUP, TABLE_HEADER_GROUP, TABLE_FOOTER_GROUP, TABLE_ROW_GROUP, TABLE_CELL, TABLE_COLUMN, TABLE_ROW, INITIAL, FLEX, INLINE_FLEX]);
}

defineClass(11, 4, $intern_4);
var BLOCK, FLEX, INITIAL, INLINE, INLINE_BLOCK, INLINE_FLEX, INLINE_TABLE, LIST_ITEM, NONE, RUN_IN, TABLE, TABLE_CAPTION, TABLE_CELL, TABLE_COLUMN, TABLE_COLUMN_GROUP, TABLE_FOOTER_GROUP, TABLE_HEADER_GROUP, TABLE_ROW, TABLE_ROW_GROUP;
var Lcom_google_gwt_dom_client_Style$Display_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Display', 11, Ljava_lang_Enum_2_classLit, values_0);
function Style$Display$1(){
  Style$Display.call(this, 'NONE', 0);
}

defineClass(244, 11, $intern_4, Style$Display$1);
var Lcom_google_gwt_dom_client_Style$Display$1_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Display/1', 244, Lcom_google_gwt_dom_client_Style$Display_2_classLit, null);
function Style$Display$10(){
  Style$Display.call(this, 'TABLE_COLUMN_GROUP', 9);
}

defineClass(253, 11, $intern_4, Style$Display$10);
var Lcom_google_gwt_dom_client_Style$Display$10_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Display/10', 253, Lcom_google_gwt_dom_client_Style$Display_2_classLit, null);
function Style$Display$11(){
  Style$Display.call(this, 'TABLE_HEADER_GROUP', 10);
}

defineClass(254, 11, $intern_4, Style$Display$11);
var Lcom_google_gwt_dom_client_Style$Display$11_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Display/11', 254, Lcom_google_gwt_dom_client_Style$Display_2_classLit, null);
function Style$Display$12(){
  Style$Display.call(this, 'TABLE_FOOTER_GROUP', 11);
}

defineClass(255, 11, $intern_4, Style$Display$12);
var Lcom_google_gwt_dom_client_Style$Display$12_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Display/12', 255, Lcom_google_gwt_dom_client_Style$Display_2_classLit, null);
function Style$Display$13(){
  Style$Display.call(this, 'TABLE_ROW_GROUP', 12);
}

defineClass(256, 11, $intern_4, Style$Display$13);
var Lcom_google_gwt_dom_client_Style$Display$13_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Display/13', 256, Lcom_google_gwt_dom_client_Style$Display_2_classLit, null);
function Style$Display$14(){
  Style$Display.call(this, 'TABLE_CELL', 13);
}

defineClass(257, 11, $intern_4, Style$Display$14);
var Lcom_google_gwt_dom_client_Style$Display$14_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Display/14', 257, Lcom_google_gwt_dom_client_Style$Display_2_classLit, null);
function Style$Display$15(){
  Style$Display.call(this, 'TABLE_COLUMN', 14);
}

defineClass(258, 11, $intern_4, Style$Display$15);
var Lcom_google_gwt_dom_client_Style$Display$15_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Display/15', 258, Lcom_google_gwt_dom_client_Style$Display_2_classLit, null);
function Style$Display$16(){
  Style$Display.call(this, 'TABLE_ROW', 15);
}

defineClass(259, 11, $intern_4, Style$Display$16);
var Lcom_google_gwt_dom_client_Style$Display$16_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Display/16', 259, Lcom_google_gwt_dom_client_Style$Display_2_classLit, null);
function Style$Display$17(){
  Style$Display.call(this, 'INITIAL', 16);
}

defineClass(260, 11, $intern_4, Style$Display$17);
var Lcom_google_gwt_dom_client_Style$Display$17_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Display/17', 260, Lcom_google_gwt_dom_client_Style$Display_2_classLit, null);
function Style$Display$18(){
  Style$Display.call(this, 'FLEX', 17);
}

defineClass(261, 11, $intern_4, Style$Display$18);
var Lcom_google_gwt_dom_client_Style$Display$18_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Display/18', 261, Lcom_google_gwt_dom_client_Style$Display_2_classLit, null);
function Style$Display$19(){
  Style$Display.call(this, 'INLINE_FLEX', 18);
}

defineClass(262, 11, $intern_4, Style$Display$19);
var Lcom_google_gwt_dom_client_Style$Display$19_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Display/19', 262, Lcom_google_gwt_dom_client_Style$Display_2_classLit, null);
function Style$Display$2(){
  Style$Display.call(this, 'BLOCK', 1);
}

defineClass(245, 11, $intern_4, Style$Display$2);
var Lcom_google_gwt_dom_client_Style$Display$2_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Display/2', 245, Lcom_google_gwt_dom_client_Style$Display_2_classLit, null);
function Style$Display$3(){
  Style$Display.call(this, 'INLINE', 2);
}

defineClass(246, 11, $intern_4, Style$Display$3);
var Lcom_google_gwt_dom_client_Style$Display$3_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Display/3', 246, Lcom_google_gwt_dom_client_Style$Display_2_classLit, null);
function Style$Display$4(){
  Style$Display.call(this, 'INLINE_BLOCK', 3);
}

defineClass(247, 11, $intern_4, Style$Display$4);
var Lcom_google_gwt_dom_client_Style$Display$4_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Display/4', 247, Lcom_google_gwt_dom_client_Style$Display_2_classLit, null);
function Style$Display$5(){
  Style$Display.call(this, 'INLINE_TABLE', 4);
}

defineClass(248, 11, $intern_4, Style$Display$5);
var Lcom_google_gwt_dom_client_Style$Display$5_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Display/5', 248, Lcom_google_gwt_dom_client_Style$Display_2_classLit, null);
function Style$Display$6(){
  Style$Display.call(this, 'LIST_ITEM', 5);
}

defineClass(249, 11, $intern_4, Style$Display$6);
var Lcom_google_gwt_dom_client_Style$Display$6_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Display/6', 249, Lcom_google_gwt_dom_client_Style$Display_2_classLit, null);
function Style$Display$7(){
  Style$Display.call(this, 'RUN_IN', 6);
}

defineClass(250, 11, $intern_4, Style$Display$7);
var Lcom_google_gwt_dom_client_Style$Display$7_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Display/7', 250, Lcom_google_gwt_dom_client_Style$Display_2_classLit, null);
function Style$Display$8(){
  Style$Display.call(this, 'TABLE', 7);
}

defineClass(251, 11, $intern_4, Style$Display$8);
var Lcom_google_gwt_dom_client_Style$Display$8_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Display/8', 251, Lcom_google_gwt_dom_client_Style$Display_2_classLit, null);
function Style$Display$9(){
  Style$Display.call(this, 'TABLE_CAPTION', 8);
}

defineClass(252, 11, $intern_4, Style$Display$9);
var Lcom_google_gwt_dom_client_Style$Display$9_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Display/9', 252, Lcom_google_gwt_dom_client_Style$Display_2_classLit, null);
function $clinit_Style$OutlineStyle(){
  $clinit_Style$OutlineStyle = emptyMethod;
  NONE_0 = new Style$OutlineStyle$1;
  DASHED = new Style$OutlineStyle$2;
  DOTTED = new Style$OutlineStyle$3;
  DOUBLE = new Style$OutlineStyle$4;
  GROOVE = new Style$OutlineStyle$5;
  INSET = new Style$OutlineStyle$6;
  OUTSET = new Style$OutlineStyle$7;
  RIDGE = new Style$OutlineStyle$8;
  SOLID = new Style$OutlineStyle$9;
}

function Style$OutlineStyle(enum$name, enum$ordinal){
  Enum.call(this, enum$name, enum$ordinal);
}

function values_1(){
  $clinit_Style$OutlineStyle();
  return stampJavaTypeInfo(getClassLiteralForArray(Lcom_google_gwt_dom_client_Style$OutlineStyle_2_classLit, 1), $intern_2, 29, 0, [NONE_0, DASHED, DOTTED, DOUBLE, GROOVE, INSET, OUTSET, RIDGE, SOLID]);
}

defineClass(29, 4, $intern_5);
var DASHED, DOTTED, DOUBLE, GROOVE, INSET, NONE_0, OUTSET, RIDGE, SOLID;
var Lcom_google_gwt_dom_client_Style$OutlineStyle_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/OutlineStyle', 29, Ljava_lang_Enum_2_classLit, values_1);
function Style$OutlineStyle$1(){
  Style$OutlineStyle.call(this, 'NONE', 0);
}

defineClass(263, 29, $intern_5, Style$OutlineStyle$1);
var Lcom_google_gwt_dom_client_Style$OutlineStyle$1_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/OutlineStyle/1', 263, Lcom_google_gwt_dom_client_Style$OutlineStyle_2_classLit, null);
function Style$OutlineStyle$2(){
  Style$OutlineStyle.call(this, 'DASHED', 1);
}

defineClass(264, 29, $intern_5, Style$OutlineStyle$2);
var Lcom_google_gwt_dom_client_Style$OutlineStyle$2_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/OutlineStyle/2', 264, Lcom_google_gwt_dom_client_Style$OutlineStyle_2_classLit, null);
function Style$OutlineStyle$3(){
  Style$OutlineStyle.call(this, 'DOTTED', 2);
}

defineClass(265, 29, $intern_5, Style$OutlineStyle$3);
var Lcom_google_gwt_dom_client_Style$OutlineStyle$3_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/OutlineStyle/3', 265, Lcom_google_gwt_dom_client_Style$OutlineStyle_2_classLit, null);
function Style$OutlineStyle$4(){
  Style$OutlineStyle.call(this, 'DOUBLE', 3);
}

defineClass(266, 29, $intern_5, Style$OutlineStyle$4);
var Lcom_google_gwt_dom_client_Style$OutlineStyle$4_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/OutlineStyle/4', 266, Lcom_google_gwt_dom_client_Style$OutlineStyle_2_classLit, null);
function Style$OutlineStyle$5(){
  Style$OutlineStyle.call(this, 'GROOVE', 4);
}

defineClass(267, 29, $intern_5, Style$OutlineStyle$5);
var Lcom_google_gwt_dom_client_Style$OutlineStyle$5_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/OutlineStyle/5', 267, Lcom_google_gwt_dom_client_Style$OutlineStyle_2_classLit, null);
function Style$OutlineStyle$6(){
  Style$OutlineStyle.call(this, 'INSET', 5);
}

defineClass(268, 29, $intern_5, Style$OutlineStyle$6);
var Lcom_google_gwt_dom_client_Style$OutlineStyle$6_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/OutlineStyle/6', 268, Lcom_google_gwt_dom_client_Style$OutlineStyle_2_classLit, null);
function Style$OutlineStyle$7(){
  Style$OutlineStyle.call(this, 'OUTSET', 6);
}

defineClass(269, 29, $intern_5, Style$OutlineStyle$7);
var Lcom_google_gwt_dom_client_Style$OutlineStyle$7_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/OutlineStyle/7', 269, Lcom_google_gwt_dom_client_Style$OutlineStyle_2_classLit, null);
function Style$OutlineStyle$8(){
  Style$OutlineStyle.call(this, 'RIDGE', 7);
}

defineClass(270, 29, $intern_5, Style$OutlineStyle$8);
var Lcom_google_gwt_dom_client_Style$OutlineStyle$8_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/OutlineStyle/8', 270, Lcom_google_gwt_dom_client_Style$OutlineStyle_2_classLit, null);
function Style$OutlineStyle$9(){
  Style$OutlineStyle.call(this, 'SOLID', 8);
}

defineClass(271, 29, $intern_5, Style$OutlineStyle$9);
var Lcom_google_gwt_dom_client_Style$OutlineStyle$9_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/OutlineStyle/9', 271, Lcom_google_gwt_dom_client_Style$OutlineStyle_2_classLit, null);
function $clinit_Style$Position(){
  $clinit_Style$Position = emptyMethod;
  STATIC = new Style$Position$1;
  RELATIVE = new Style$Position$2;
  ABSOLUTE = new Style$Position$3;
  FIXED = new Style$Position$4;
}

function Style$Position(enum$name, enum$ordinal){
  Enum.call(this, enum$name, enum$ordinal);
}

function values_2(){
  $clinit_Style$Position();
  return stampJavaTypeInfo(getClassLiteralForArray(Lcom_google_gwt_dom_client_Style$Position_2_classLit, 1), $intern_2, 50, 0, [STATIC, RELATIVE, ABSOLUTE, FIXED]);
}

defineClass(50, 4, $intern_6);
var ABSOLUTE, FIXED, RELATIVE, STATIC;
var Lcom_google_gwt_dom_client_Style$Position_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Position', 50, Ljava_lang_Enum_2_classLit, values_2);
function Style$Position$1(){
  Style$Position.call(this, 'STATIC', 0);
}

defineClass(272, 50, $intern_6, Style$Position$1);
_.getCssName = function getCssName(){
  return 'static';
}
;
var Lcom_google_gwt_dom_client_Style$Position$1_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Position/1', 272, Lcom_google_gwt_dom_client_Style$Position_2_classLit, null);
function Style$Position$2(){
  Style$Position.call(this, 'RELATIVE', 1);
}

defineClass(273, 50, $intern_6, Style$Position$2);
_.getCssName = function getCssName_0(){
  return 'relative';
}
;
var Lcom_google_gwt_dom_client_Style$Position$2_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Position/2', 273, Lcom_google_gwt_dom_client_Style$Position_2_classLit, null);
function Style$Position$3(){
  Style$Position.call(this, 'ABSOLUTE', 2);
}

defineClass(274, 50, $intern_6, Style$Position$3);
_.getCssName = function getCssName_1(){
  return 'absolute';
}
;
var Lcom_google_gwt_dom_client_Style$Position$3_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Position/3', 274, Lcom_google_gwt_dom_client_Style$Position_2_classLit, null);
function Style$Position$4(){
  Style$Position.call(this, 'FIXED', 3);
}

defineClass(275, 50, $intern_6, Style$Position$4);
_.getCssName = function getCssName_2(){
  return 'fixed';
}
;
var Lcom_google_gwt_dom_client_Style$Position$4_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Position/4', 275, Lcom_google_gwt_dom_client_Style$Position_2_classLit, null);
function $clinit_Style$TextAlign(){
  $clinit_Style$TextAlign = emptyMethod;
  CENTER = new Style$TextAlign$1;
  JUSTIFY = new Style$TextAlign$2;
  LEFT = new Style$TextAlign$3;
  RIGHT = new Style$TextAlign$4;
}

function Style$TextAlign(enum$name, enum$ordinal){
  Enum.call(this, enum$name, enum$ordinal);
}

function values_3(){
  $clinit_Style$TextAlign();
  return stampJavaTypeInfo(getClassLiteralForArray(Lcom_google_gwt_dom_client_Style$TextAlign_2_classLit, 1), $intern_2, 51, 0, [CENTER, JUSTIFY, LEFT, RIGHT]);
}

defineClass(51, 4, $intern_7);
var CENTER, JUSTIFY, LEFT, RIGHT;
var Lcom_google_gwt_dom_client_Style$TextAlign_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/TextAlign', 51, Ljava_lang_Enum_2_classLit, values_3);
function Style$TextAlign$1(){
  Style$TextAlign.call(this, 'CENTER', 0);
}

defineClass(276, 51, $intern_7, Style$TextAlign$1);
var Lcom_google_gwt_dom_client_Style$TextAlign$1_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/TextAlign/1', 276, Lcom_google_gwt_dom_client_Style$TextAlign_2_classLit, null);
function Style$TextAlign$2(){
  Style$TextAlign.call(this, 'JUSTIFY', 1);
}

defineClass(277, 51, $intern_7, Style$TextAlign$2);
var Lcom_google_gwt_dom_client_Style$TextAlign$2_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/TextAlign/2', 277, Lcom_google_gwt_dom_client_Style$TextAlign_2_classLit, null);
function Style$TextAlign$3(){
  Style$TextAlign.call(this, 'LEFT', 2);
}

defineClass(278, 51, $intern_7, Style$TextAlign$3);
var Lcom_google_gwt_dom_client_Style$TextAlign$3_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/TextAlign/3', 278, Lcom_google_gwt_dom_client_Style$TextAlign_2_classLit, null);
function Style$TextAlign$4(){
  Style$TextAlign.call(this, 'RIGHT', 3);
}

defineClass(279, 51, $intern_7, Style$TextAlign$4);
var Lcom_google_gwt_dom_client_Style$TextAlign$4_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/TextAlign/4', 279, Lcom_google_gwt_dom_client_Style$TextAlign_2_classLit, null);
function $clinit_Style$Unit(){
  $clinit_Style$Unit = emptyMethod;
  PX = new Style$Unit$1;
  PCT = new Style$Unit$2;
  EM = new Style$Unit$3;
  EX = new Style$Unit$4;
  PT = new Style$Unit$5;
  PC = new Style$Unit$6;
  IN = new Style$Unit$7;
  CM = new Style$Unit$8;
  MM = new Style$Unit$9;
}

function Style$Unit(enum$name, enum$ordinal){
  Enum.call(this, enum$name, enum$ordinal);
}

function values_4(){
  $clinit_Style$Unit();
  return stampJavaTypeInfo(getClassLiteralForArray(Lcom_google_gwt_dom_client_Style$Unit_2_classLit, 1), $intern_2, 28, 0, [PX, PCT, EM, EX, PT, PC, IN, CM, MM]);
}

defineClass(28, 4, $intern_8);
var CM, EM, EX, IN, MM, PC, PCT, PT, PX;
var Lcom_google_gwt_dom_client_Style$Unit_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Unit', 28, Ljava_lang_Enum_2_classLit, values_4);
function Style$Unit$1(){
  Style$Unit.call(this, 'PX', 0);
}

defineClass(235, 28, $intern_8, Style$Unit$1);
var Lcom_google_gwt_dom_client_Style$Unit$1_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Unit/1', 235, Lcom_google_gwt_dom_client_Style$Unit_2_classLit, null);
function Style$Unit$2(){
  Style$Unit.call(this, 'PCT', 1);
}

defineClass(236, 28, $intern_8, Style$Unit$2);
var Lcom_google_gwt_dom_client_Style$Unit$2_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Unit/2', 236, Lcom_google_gwt_dom_client_Style$Unit_2_classLit, null);
function Style$Unit$3(){
  Style$Unit.call(this, 'EM', 2);
}

defineClass(237, 28, $intern_8, Style$Unit$3);
var Lcom_google_gwt_dom_client_Style$Unit$3_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Unit/3', 237, Lcom_google_gwt_dom_client_Style$Unit_2_classLit, null);
function Style$Unit$4(){
  Style$Unit.call(this, 'EX', 3);
}

defineClass(238, 28, $intern_8, Style$Unit$4);
var Lcom_google_gwt_dom_client_Style$Unit$4_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Unit/4', 238, Lcom_google_gwt_dom_client_Style$Unit_2_classLit, null);
function Style$Unit$5(){
  Style$Unit.call(this, 'PT', 4);
}

defineClass(239, 28, $intern_8, Style$Unit$5);
var Lcom_google_gwt_dom_client_Style$Unit$5_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Unit/5', 239, Lcom_google_gwt_dom_client_Style$Unit_2_classLit, null);
function Style$Unit$6(){
  Style$Unit.call(this, 'PC', 5);
}

defineClass(240, 28, $intern_8, Style$Unit$6);
var Lcom_google_gwt_dom_client_Style$Unit$6_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Unit/6', 240, Lcom_google_gwt_dom_client_Style$Unit_2_classLit, null);
function Style$Unit$7(){
  Style$Unit.call(this, 'IN', 6);
}

defineClass(241, 28, $intern_8, Style$Unit$7);
var Lcom_google_gwt_dom_client_Style$Unit$7_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Unit/7', 241, Lcom_google_gwt_dom_client_Style$Unit_2_classLit, null);
function Style$Unit$8(){
  Style$Unit.call(this, 'CM', 7);
}

defineClass(242, 28, $intern_8, Style$Unit$8);
var Lcom_google_gwt_dom_client_Style$Unit$8_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Unit/8', 242, Lcom_google_gwt_dom_client_Style$Unit_2_classLit, null);
function Style$Unit$9(){
  Style$Unit.call(this, 'MM', 8);
}

defineClass(243, 28, $intern_8, Style$Unit$9);
var Lcom_google_gwt_dom_client_Style$Unit$9_2_classLit = createForEnum('com.google.gwt.dom.client', 'Style/Unit/9', 243, Lcom_google_gwt_dom_client_Style$Unit_2_classLit, null);
function $clinit_StyleInjector(){
  $clinit_StyleInjector = emptyMethod;
  toInject = [];
  toInjectAtEnd = [];
  toInjectAtStart = [];
  flusher = new StyleInjector$1;
}

function flush(){
  $clinit_StyleInjector();
  var css, maybeReturn, toReturn;
  toReturn = null;
  if (toInjectAtStart.length != 0) {
    css = toInjectAtStart.join('');
    maybeReturn = $injectStyleSheetAtStart(($clinit_StyleInjector$StyleInjectorImpl() , IMPL), css);
    !toInjectAtStart && (toReturn = maybeReturn);
    toInjectAtStart.length = 0;
  }
  if (toInject.length != 0) {
    css = toInject.join('');
    maybeReturn = $injectStyleSheet(($clinit_StyleInjector$StyleInjectorImpl() , IMPL), css);
    !toInject && (toReturn = maybeReturn);
    toInject.length = 0;
  }
  if (toInjectAtEnd.length != 0) {
    css = toInjectAtEnd.join('');
    maybeReturn = $injectStyleSheet(($clinit_StyleInjector$StyleInjectorImpl() , IMPL), css);
    !toInjectAtEnd && (toReturn = maybeReturn);
    toInjectAtEnd.length = 0;
  }
  needsInjection = false;
  return toReturn;
}

function inject(css){
  $clinit_StyleInjector();
  $push_0(toInject, css);
  schedule();
}

function schedule(){
  if (!needsInjection) {
    needsInjection = true;
    $scheduleFinally(($clinit_SchedulerImpl() , INSTANCE), flusher);
  }
}

var flusher, needsInjection = false, toInject, toInjectAtEnd, toInjectAtStart;
function StyleInjector$1(){
}

defineClass(357, 1, {}, StyleInjector$1);
_.execute_1 = function execute_3(){
  ($clinit_StyleInjector() , needsInjection) && flush();
}
;
var Lcom_google_gwt_dom_client_StyleInjector$1_2_classLit = createForClass('com.google.gwt.dom.client', 'StyleInjector/1', 357);
function $clinit_StyleInjector$StyleInjectorImpl(){
  $clinit_StyleInjector$StyleInjectorImpl = emptyMethod;
  IMPL = new StyleInjector$StyleInjectorImpl;
}

function $createElement_1(contents){
  var style;
  style = $createStyleElement($doc);
  style['language'] = 'text/css';
  $setInnerText_0(($clinit_DOMImpl() , style), contents);
  return style;
}

function $getHead(this$static){
  var elt;
  if (!this$static.head) {
    elt = $doc.getElementsByTagName('head')[0];
    this$static.head = elt;
  }
  return this$static.head;
}

function $injectStyleSheet(this$static, contents){
  var style;
  style = $createElement_1(contents);
  $appendChild($getHead(this$static), style);
  return style;
}

function $injectStyleSheetAtStart(this$static, contents){
  var style;
  style = $createElement_1(contents);
  $insertBefore($getHead(this$static), style, this$static.head.firstChild);
  return style;
}

function StyleInjector$StyleInjectorImpl(){
}

defineClass(356, 1, {}, StyleInjector$StyleInjectorImpl);
var IMPL;
var Lcom_google_gwt_dom_client_StyleInjector$StyleInjectorImpl_2_classLit = createForClass('com.google.gwt.dom.client', 'StyleInjector/StyleInjectorImpl', 356);
function $setColSpan(this$static, colSpan){
  this$static.colSpan = colSpan;
}

defineClass(438, 1, {});
_.toString_0 = function toString_3(){
  return 'An event type';
}
;
var Lcom_google_web_bindery_event_shared_Event_2_classLit = createForClass('com.google.web.bindery.event.shared', 'Event', 438);
function $overrideSource(this$static, source){
  this$static.source = source;
}

defineClass(439, 438, {});
_.getAssociatedType_0 = function getAssociatedType(){
  return this.getAssociatedType();
}
;
_.dead = false;
var Lcom_google_gwt_event_shared_GwtEvent_2_classLit = createForClass('com.google.gwt.event.shared', 'GwtEvent', 439);
function $setNativeEvent(this$static, nativeEvent){
  this$static.nativeEvent = nativeEvent;
}

function $setRelativeElement(this$static, relativeElem){
  this$static.relativeElem = relativeElem;
}

function fireNativeEvent(nativeEvent, handlerSource, relativeElem){
  var currentNative, currentRelativeElem, type_0, type$iterator, types;
  if (registered) {
    types = castTo($unsafeGet(registered, ($clinit_DOMImpl() , nativeEvent).type), 32);
    if (types) {
      for (type$iterator = types.iterator(); type$iterator.hasNext_0();) {
        type_0 = castTo(type$iterator.next_1(), 100);
        currentNative = type_0.flyweight.nativeEvent;
        currentRelativeElem = type_0.flyweight.relativeElem;
        $setNativeEvent(type_0.flyweight, nativeEvent);
        $setRelativeElement(type_0.flyweight, relativeElem);
        $fireEvent_0(handlerSource, type_0.flyweight);
        $setNativeEvent(type_0.flyweight, currentNative);
        $setRelativeElement(type_0.flyweight, currentRelativeElem);
      }
    }
  }
}

defineClass(445, 439, {});
_.getAssociatedType = function getAssociatedType_0(){
  return this.getAssociatedType_1();
}
;
_.getAssociatedType_0 = function getAssociatedType_1(){
  return this.getAssociatedType_1();
}
;
var registered;
var Lcom_google_gwt_event_dom_client_DomEvent_2_classLit = createForClass('com.google.gwt.event.dom.client', 'DomEvent', 445);
function $clinit_ChangeEvent(){
  $clinit_ChangeEvent = emptyMethod;
  TYPE = new DomEvent$Type('change', new ChangeEvent);
}

function ChangeEvent(){
}

defineClass(399, 445, {}, ChangeEvent);
_.dispatch = function dispatch(handler){
  castTo(handler, 414).onChange(this);
}
;
_.getAssociatedType = function getAssociatedType_3(){
  return TYPE;
}
;
_.getAssociatedType_0 = function getAssociatedType_4(){
  return TYPE;
}
;
_.getAssociatedType_1 = function getAssociatedType_2(){
  return TYPE;
}
;
var TYPE;
var Lcom_google_gwt_event_dom_client_ChangeEvent_2_classLit = createForClass('com.google.gwt.event.dom.client', 'ChangeEvent', 399);
defineClass(446, 445, {});
var Lcom_google_gwt_event_dom_client_HumanInputEvent_2_classLit = createForClass('com.google.gwt.event.dom.client', 'HumanInputEvent', 446);
defineClass(447, 446, {});
var Lcom_google_gwt_event_dom_client_MouseEvent_2_classLit = createForClass('com.google.gwt.event.dom.client', 'MouseEvent', 447);
function $clinit_ClickEvent(){
  $clinit_ClickEvent = emptyMethod;
  TYPE_0 = new DomEvent$Type('click', new ClickEvent);
}

function ClickEvent(){
}

defineClass(303, 447, {}, ClickEvent);
_.dispatch = function dispatch_0(handler){
  castTo(handler, 72).onClick(this);
}
;
_.getAssociatedType = function getAssociatedType_6(){
  return TYPE_0;
}
;
_.getAssociatedType_0 = function getAssociatedType_7(){
  return TYPE_0;
}
;
_.getAssociatedType_1 = function getAssociatedType_5(){
  return TYPE_0;
}
;
var TYPE_0;
var Lcom_google_gwt_event_dom_client_ClickEvent_2_classLit = createForClass('com.google.gwt.event.dom.client', 'ClickEvent', 303);
defineClass(225, 1, {});
_.hashCode_1 = function hashCode_2(){
  return this.index_0;
}
;
_.toString_0 = function toString_4(){
  return 'Event type';
}
;
_.index_0 = 0;
var nextHashCode = 0;
var Lcom_google_web_bindery_event_shared_Event$Type_2_classLit = createForClass('com.google.web.bindery.event.shared', 'Event/Type', 225);
function GwtEvent$Type(){
  this.index_0 = ++nextHashCode;
}

defineClass(64, 225, {}, GwtEvent$Type);
var Lcom_google_gwt_event_shared_GwtEvent$Type_2_classLit = createForClass('com.google.gwt.event.shared', 'GwtEvent/Type', 64);
function DomEvent$Type(eventName, flyweight){
  var types;
  GwtEvent$Type.call(this);
  this.flyweight = flyweight;
  !registered && (registered = new PrivateMap);
  types = castTo($unsafeGet(registered, eventName), 32);
  if (!types) {
    types = new ArrayList;
    $unsafePut(registered, eventName, types);
  }
  types.add_0(this);
  this.name_0 = eventName;
}

defineClass(100, 64, {100:1}, DomEvent$Type);
var Lcom_google_gwt_event_dom_client_DomEvent$Type_2_classLit = createForClass('com.google.gwt.event.dom.client', 'DomEvent/Type', 100);
function $unsafeGet(this$static, key){
  return this$static.map_0[key];
}

function $unsafePut(this$static, key, value_0){
  this$static.map_0[key] = value_0;
}

function PrivateMap(){
  this.map_0 = {};
}

defineClass(330, 1, {}, PrivateMap);
var Lcom_google_gwt_event_dom_client_PrivateMap_2_classLit = createForClass('com.google.gwt.event.dom.client', 'PrivateMap', 330);
function CloseEvent_0(){
}

function fire_0(source){
  var event_0;
  if (TYPE_1) {
    event_0 = new CloseEvent_0;
    source.fireEvent(event_0);
  }
}

defineClass(304, 439, {}, CloseEvent_0);
_.dispatch = function dispatch_1(handler){
  castTo(handler, 413).onClose(this);
}
;
_.getAssociatedType_0 = function getAssociatedType_9(){
  return TYPE_1;
}
;
_.getAssociatedType = function getAssociatedType_8(){
  return TYPE_1;
}
;
var TYPE_1;
var Lcom_google_gwt_event_logical_shared_CloseEvent_2_classLit = createForClass('com.google.gwt.event.logical.shared', 'CloseEvent', 304);
function $dispatch(handler){
  $updateImage(handler.imager, handler.this$01.isOpen, handler.iconImage);
}

function OpenEvent(){
}

function fire_1(source){
  var event_0;
  if (TYPE_2) {
    event_0 = new OpenEvent;
    !!source.handlerManager && $fireEvent(source.handlerManager, event_0);
  }
}

defineClass(402, 439, {}, OpenEvent);
_.dispatch = function dispatch_2(handler){
  $dispatch(castTo(handler, 459));
}
;
_.getAssociatedType_0 = function getAssociatedType_11(){
  return TYPE_2;
}
;
_.getAssociatedType = function getAssociatedType_10(){
  return TYPE_2;
}
;
var TYPE_2;
var Lcom_google_gwt_event_logical_shared_OpenEvent_2_classLit = createForClass('com.google.gwt.event.logical.shared', 'OpenEvent', 402);
defineClass(440, 439, {});
_.dispatch = function dispatch_3(handler){
  throwClassCastExceptionUnlessNull(handler);
  null.$_nullMethod();
}
;
_.getAssociatedType_0 = function getAssociatedType_13(){
  return TYPE_3;
}
;
_.getAssociatedType = function getAssociatedType_12(){
  return TYPE_3;
}
;
var TYPE_3;
var Lcom_google_gwt_event_logical_shared_ValueChangeEvent_2_classLit = createForClass('com.google.gwt.event.logical.shared', 'ValueChangeEvent', 440);
function $addHandler(this$static, type_0, handler){
  return new LegacyHandlerWrapper($doAdd(this$static.eventBus, type_0, handler));
}

function $fireEvent(this$static, event_0){
  var e, oldSource;
  !event_0.dead || (event_0.dead = false , event_0.source = null);
  oldSource = event_0.source;
  $overrideSource(event_0, this$static.source);
  try {
    $doFire(this$static.eventBus, event_0);
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 75)) {
      e = $e0;
      throw toJs(new UmbrellaException_0(e.causes));
    }
     else 
      throw toJs($e0);
  }
   finally {
    oldSource == null?(event_0.dead = true , event_0.source = null):(event_0.source = oldSource);
  }
}

function HandlerManager(source){
  this.eventBus = new HandlerManager$Bus;
  this.source = source;
}

defineClass(98, 1, {12:1}, HandlerManager);
_.fireEvent = function fireEvent(event_0){
  $fireEvent(this, event_0);
}
;
var Lcom_google_gwt_event_shared_HandlerManager_2_classLit = createForClass('com.google.gwt.event.shared', 'HandlerManager', 98);
defineClass(441, 1, {});
var Lcom_google_web_bindery_event_shared_EventBus_2_classLit = createForClass('com.google.web.bindery.event.shared', 'EventBus', 441);
function $defer(this$static, command){
  !this$static.deferredDeltas && (this$static.deferredDeltas = new ArrayList);
  $add_6(this$static.deferredDeltas, command);
}

function $doAdd(this$static, type_0, handler){
  var l;
  if (!type_0) {
    throw toJs(new NullPointerException_0('Cannot add a handler with a null type'));
  }
  this$static.firingDepth > 0?$defer(this$static, new SimpleEventBus$2(this$static, type_0, handler)):(l = $ensureHandlerList(this$static, type_0, null) , l.add_0(handler));
  return new SimpleEventBus$1(this$static, type_0, handler);
}

function $doAddNow(this$static, type_0, source, handler){
  var l;
  l = $ensureHandlerList(this$static, type_0, source);
  l.add_0(handler);
}

function $doFire(this$static, event_0){
  var causes, directHandlers, e, handler, handlers, it;
  if (!event_0) {
    throw toJs(new NullPointerException_0('Cannot fire null event'));
  }
  try {
    ++this$static.firingDepth;
    handlers = (directHandlers = $getHandlerList(this$static, event_0.getAssociatedType_0(), null) , directHandlers);
    causes = null;
    it = this$static.isReverseOrder?handlers.listIterator_0(handlers.size_1()):handlers.listIterator();
    while (this$static.isReverseOrder?it.hasPrevious():it.hasNext_0()) {
      handler = this$static.isReverseOrder?it.previous():it.next_1();
      try {
        event_0.dispatch(castTo(handler, 40));
      }
       catch ($e0) {
        $e0 = toJava($e0);
        if (instanceOf($e0, 6)) {
          e = $e0;
          !causes && (causes = new HashSet);
          $put_1(causes.map_0, e, causes);
        }
         else 
          throw toJs($e0);
      }
    }
    if (causes) {
      throw toJs(new UmbrellaException(causes));
    }
  }
   finally {
    --this$static.firingDepth;
    this$static.firingDepth == 0 && $handleQueuedAddsAndRemoves(this$static);
  }
}

function $doRemoveNow(this$static, type_0, source, handler){
  var l, removed, sourceMap;
  l = $getHandlerList(this$static, type_0, source);
  removed = l.remove_1(handler);
  removed && l.isEmpty_0() && (sourceMap = castTo($get_1(this$static.map_0, type_0), 59) , castTo(sourceMap.remove_2(source), 32) , sourceMap.isEmpty_0() && $remove_6(this$static.map_0, type_0) , undefined);
}

function $ensureHandlerList(this$static, type_0, source){
  var handlers, sourceMap;
  sourceMap = castTo($get_1(this$static.map_0, type_0), 59);
  if (!sourceMap) {
    sourceMap = new HashMap;
    $put_1(this$static.map_0, type_0, sourceMap);
  }
  handlers = castTo(sourceMap.get_0(source), 32);
  if (!handlers) {
    handlers = new ArrayList;
    sourceMap.put(source, handlers);
  }
  return handlers;
}

function $getHandlerList(this$static, type_0, source){
  var handlers, sourceMap;
  sourceMap = castTo($get_1(this$static.map_0, type_0), 59);
  if (!sourceMap) {
    return $clinit_Collections() , $clinit_Collections() , EMPTY_LIST;
  }
  handlers = castTo(sourceMap.get_0(source), 32);
  if (!handlers) {
    return $clinit_Collections() , $clinit_Collections() , EMPTY_LIST;
  }
  return handlers;
}

function $handleQueuedAddsAndRemoves(this$static){
  var c, c$iterator;
  if (this$static.deferredDeltas) {
    try {
      for (c$iterator = new ArrayList$1(this$static.deferredDeltas); c$iterator.i < c$iterator.this$01.array.length;) {
        c = castTo($next_4(c$iterator), 415);
        c.execute_1();
      }
    }
     finally {
      this$static.deferredDeltas = null;
    }
  }
}

defineClass(281, 441, {});
_.firingDepth = 0;
_.isReverseOrder = false;
var Lcom_google_web_bindery_event_shared_SimpleEventBus_2_classLit = createForClass('com.google.web.bindery.event.shared', 'SimpleEventBus', 281);
function $doRemove(this$static, type_0, source, handler){
  this$static.firingDepth > 0?$defer(this$static, new SimpleEventBus$3(this$static, type_0, source, handler)):$doRemoveNow(this$static, type_0, source, handler);
}

function HandlerManager$Bus(){
  this.map_0 = new HashMap;
  this.isReverseOrder = false;
}

defineClass(282, 281, {}, HandlerManager$Bus);
var Lcom_google_gwt_event_shared_HandlerManager$Bus_2_classLit = createForClass('com.google.gwt.event.shared', 'HandlerManager/Bus', 282);
function LegacyHandlerWrapper(real){
  this.real = real;
}

defineClass(331, 1, {}, LegacyHandlerWrapper);
var Lcom_google_gwt_event_shared_LegacyHandlerWrapper_2_classLit = createForClass('com.google.gwt.event.shared', 'LegacyHandlerWrapper', 331);
function UmbrellaException(causes){
  var cause, cause$iterator, i;
  RuntimeException_1.call(this, makeMessage(causes), causes.isEmpty_0()?null:castTo(causes.iterator().next_1(), 6));
  this.causes = causes;
  i = 0;
  for (cause$iterator = causes.iterator(); cause$iterator.hasNext_0();) {
    cause = castTo(cause$iterator.next_1(), 6);
    if (i++ == 0) {
      continue;
    }
    $addSuppressed(this, cause);
  }
}

function makeMessage(causes){
  var b, count, first, t, t$iterator;
  count = causes.size_1();
  if (count == 0) {
    return null;
  }
  b = new StringBuilder_1(count == 1?'Exception caught: ':count + ' exceptions caught: ');
  first = true;
  for (t$iterator = causes.iterator(); t$iterator.hasNext_0();) {
    t = castTo(t$iterator.next_1(), 6);
    first?(first = false):(b.string += '; ' , b);
    $append_4(b, t.getMessage());
  }
  return b.string;
}

defineClass(75, 7, $intern_9, UmbrellaException);
var Lcom_google_web_bindery_event_shared_UmbrellaException_2_classLit = createForClass('com.google.web.bindery.event.shared', 'UmbrellaException', 75);
function UmbrellaException_0(causes){
  UmbrellaException.call(this, causes);
}

defineClass(128, 75, $intern_9, UmbrellaException_0);
var Lcom_google_gwt_event_shared_UmbrellaException_2_classLit = createForClass('com.google.gwt.event.shared', 'UmbrellaException', 128);
function $cancel_1(this$static){
  var xhr;
  if (!this$static.xmlHttpRequest) {
    return;
  }
  $cancel_0(this$static.timer);
  xhr = this$static.xmlHttpRequest;
  this$static.xmlHttpRequest = null;
  $clearOnReadyStateChange(xhr);
  xhr.abort();
}

function $fireOnResponseReceived(this$static, callback){
  var response, xhr;
  if (!this$static.xmlHttpRequest) {
    return;
  }
  $cancel_0(this$static.timer);
  xhr = this$static.xmlHttpRequest;
  this$static.xmlHttpRequest = null;
  response = new ResponseImpl(xhr);
  $onResponseReceived(callback, response);
}

function $fireOnTimeout(this$static){
  if (!this$static.xmlHttpRequest) {
    return;
  }
  $cancel_1(this$static);
  $onError(this$static.callback, new RequestTimeoutException(this$static.timeoutMillis));
}

function Request_0(xmlHttpRequest, timeoutMillis, callback){
  this.timer = new Request$1(this);
  if (!xmlHttpRequest) {
    throw toJs(new NullPointerException);
  }
  if (!callback) {
    throw toJs(new NullPointerException);
  }
  if (timeoutMillis < 0) {
    throw toJs(new IllegalArgumentException);
  }
  this.callback = callback;
  this.timeoutMillis = timeoutMillis;
  this.xmlHttpRequest = xmlHttpRequest;
  timeoutMillis > 0 && $schedule(this.timer, timeoutMillis);
}

defineClass(318, 1, {}, Request_0);
_.timeoutMillis = 0;
var Lcom_google_gwt_http_client_Request_2_classLit = createForClass('com.google.gwt.http.client', 'Request', 318);
function Request$1(this$0){
  this.this$01 = this$0;
  Timer.call(this);
}

defineClass(319, 155, {}, Request$1);
_.run = function run_0(){
  $fireOnTimeout(this.this$01);
}
;
var Lcom_google_gwt_http_client_Request$1_2_classLit = createForClass('com.google.gwt.http.client', 'Request/1', 319);
function $clinit_RequestBuilder(){
  $clinit_RequestBuilder = emptyMethod;
  new RequestBuilder$Method('DELETE');
  new RequestBuilder$Method('GET');
  new RequestBuilder$Method('HEAD');
  POST = new RequestBuilder$Method('POST');
  new RequestBuilder$Method('PUT');
}

function $doSend(this$static, requestData, callback){
  var e, request, requestPermissionException, xmlHttpRequest;
  xmlHttpRequest = new $wnd.XMLHttpRequest;
  try {
    $open(xmlHttpRequest, this$static.httpMethod, this$static.url_0);
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 62)) {
      e = $e0;
      requestPermissionException = new RequestPermissionException(this$static.url_0);
      $initCause(requestPermissionException, new RequestException(e.getMessage()));
      throw toJs(requestPermissionException);
    }
     else 
      throw toJs($e0);
  }
  $setHeaders(this$static, xmlHttpRequest);
  this$static.includeCredentials && (xmlHttpRequest.withCredentials = true , undefined);
  request = new Request_0(xmlHttpRequest, this$static.timeoutMillis, callback);
  $setOnReadyStateChange(xmlHttpRequest, new RequestBuilder$1(request, callback));
  try {
    xmlHttpRequest.send(requestData);
  }
   catch ($e1) {
    $e1 = toJava($e1);
    if (instanceOf($e1, 62)) {
      e = $e1;
      throw toJs(new RequestException(e.getMessage()));
    }
     else 
      throw toJs($e1);
  }
  return request;
}

function $setHeader(this$static, header, value_0){
  throwIfEmptyOrNull('header', header);
  throwIfEmptyOrNull('value', value_0);
  !this$static.headers && (this$static.headers = new HashMap);
  $putStringValue(this$static.headers, header, value_0);
}

function $setHeaders(this$static, xmlHttpRequest){
  var e, header, header$iterator;
  if (!!this$static.headers && $size(this$static.headers) > 0) {
    for (header$iterator = new AbstractHashMap$EntrySetIterator((new AbstractHashMap$EntrySet(this$static.headers)).this$01); header$iterator.hasNext;) {
      header = $next_3(header$iterator);
      try {
        $setRequestHeader(xmlHttpRequest, castToString(header.getKey()), castToString(header.getValue_0()));
      }
       catch ($e0) {
        $e0 = toJava($e0);
        if (instanceOf($e0, 62)) {
          e = $e0;
          throw toJs(new RequestException(e.getMessage()));
        }
         else 
          throw toJs($e0);
      }
    }
  }
   else {
    xmlHttpRequest.setRequestHeader('Content-Type', 'text/plain; charset=utf-8');
  }
}

function RequestBuilder(httpMethod, url_0){
  $clinit_RequestBuilder();
  RequestBuilder_0.call(this, !httpMethod?null:httpMethod.name_0, url_0);
}

function RequestBuilder_0(httpMethod, url_0){
  throwIfEmptyOrNull('httpMethod', httpMethod);
  throwIfEmptyOrNull('url', url_0);
  this.httpMethod = httpMethod;
  this.url_0 = url_0;
}

defineClass(159, 1, {}, RequestBuilder);
_.includeCredentials = false;
_.timeoutMillis = 0;
var POST;
var Lcom_google_gwt_http_client_RequestBuilder_2_classLit = createForClass('com.google.gwt.http.client', 'RequestBuilder', 159);
function RequestBuilder$1(val$request, val$callback){
  this.val$request2 = val$request;
  this.val$callback3 = val$callback;
}

defineClass(334, 1, {}, RequestBuilder$1);
_.onReadyStateChange = function onReadyStateChange(xhr){
  if (xhr.readyState == 4) {
    $clearOnReadyStateChange(xhr);
    $fireOnResponseReceived(this.val$request2, this.val$callback3);
  }
}
;
var Lcom_google_gwt_http_client_RequestBuilder$1_2_classLit = createForClass('com.google.gwt.http.client', 'RequestBuilder/1', 334);
function RequestBuilder$Method(name_0){
  this.name_0 = name_0;
}

defineClass(86, 1, {}, RequestBuilder$Method);
_.toString_0 = function toString_5(){
  return this.name_0;
}
;
var Lcom_google_gwt_http_client_RequestBuilder$Method_2_classLit = createForClass('com.google.gwt.http.client', 'RequestBuilder/Method', 86);
function RequestException(message){
  Exception.call(this, message);
}

defineClass(57, 60, $intern_10, RequestException);
var Lcom_google_gwt_http_client_RequestException_2_classLit = createForClass('com.google.gwt.http.client', 'RequestException', 57);
function RequestPermissionException(url_0){
  RequestException.call(this, 'The URL ' + url_0 + ' is invalid or violates the same-origin security restriction');
}

defineClass(343, 57, $intern_10, RequestPermissionException);
var Lcom_google_gwt_http_client_RequestPermissionException_2_classLit = createForClass('com.google.gwt.http.client', 'RequestPermissionException', 343);
function RequestTimeoutException(timeoutMillis){
  RequestException.call(this, 'A request timeout has expired after ' + timeoutMillis + ' ms');
}

defineClass(361, 57, $intern_10, RequestTimeoutException);
var Lcom_google_gwt_http_client_RequestTimeoutException_2_classLit = createForClass('com.google.gwt.http.client', 'RequestTimeoutException', 361);
defineClass(453, 1, {});
var Lcom_google_gwt_http_client_Response_2_classLit = createForClass('com.google.gwt.http.client', 'Response', 453);
function ResponseImpl(xmlHttpRequest){
  this.xmlHttpRequest = xmlHttpRequest;
}

defineClass(358, 453, {}, ResponseImpl);
var Lcom_google_gwt_http_client_ResponseImpl_2_classLit = createForClass('com.google.gwt.http.client', 'ResponseImpl', 358);
function throwIfEmptyOrNull(name_0, value_0){
  throwIfNull(name_0, value_0);
  if (0 == $trim(value_0).length) {
    throw toJs(new IllegalArgumentException_0(name_0 + ' cannot be empty'));
  }
}

function throwIfNull(name_0, value_0){
  if (null == value_0) {
    throw toJs(new NullPointerException_0(name_0 + ' cannot be null'));
  }
}

function getDirectionOnElement(elem){
  var dirPropertyValue;
  dirPropertyValue = $getPropertyString(elem, 'dir');
  if ($equalsIgnoreCase('rtl', dirPropertyValue)) {
    return $clinit_HasDirection$Direction() , RTL;
  }
   else if ($equalsIgnoreCase('ltr', dirPropertyValue)) {
    return $clinit_HasDirection$Direction() , LTR;
  }
  return $clinit_HasDirection$Direction() , DEFAULT;
}

function setDirectionOnElement(elem, direction){
  switch (direction.ordinal) {
    case 0:
      {
        elem['dir'] = 'rtl';
        break;
      }

    case 1:
      {
        elem['dir'] = 'ltr';
        break;
      }

    case 2:
      {
        getDirectionOnElement(elem) != ($clinit_HasDirection$Direction() , DEFAULT) && (elem['dir'] = '' , undefined);
        break;
      }

  }
}

function $getDefaultNative(){
  return ['USD', 'US$', 2, 'US$', '$'];
}

function $clinit_HasDirection$Direction(){
  $clinit_HasDirection$Direction = emptyMethod;
  RTL = new HasDirection$Direction('RTL', 0);
  LTR = new HasDirection$Direction('LTR', 1);
  DEFAULT = new HasDirection$Direction('DEFAULT', 2);
}

function HasDirection$Direction(enum$name, enum$ordinal){
  Enum.call(this, enum$name, enum$ordinal);
}

function values_5(){
  $clinit_HasDirection$Direction();
  return stampJavaTypeInfo(getClassLiteralForArray(Lcom_google_gwt_i18n_client_HasDirection$Direction_2_classLit, 1), $intern_2, 83, 0, [RTL, LTR, DEFAULT]);
}

defineClass(83, 4, {83:1, 3:1, 5:1, 4:1}, HasDirection$Direction);
var DEFAULT, LTR, RTL;
var Lcom_google_gwt_i18n_client_HasDirection$Direction_2_classLit = createForEnum('com.google.gwt.i18n.client', 'HasDirection/Direction', 83, Ljava_lang_Enum_2_classLit, values_5);
function $clinit_LocaleInfo(){
  $clinit_LocaleInfo = emptyMethod;
  instance_2 = new LocaleInfo;
}

function $getNumberConstants(this$static){
  !this$static.numberConstants && (this$static.numberConstants = new NumberConstantsImpl_);
  return this$static.numberConstants;
}

function LocaleInfo(){
}

defineClass(232, 1, {}, LocaleInfo);
var instance_2;
var Lcom_google_gwt_i18n_client_LocaleInfo_2_classLit = createForClass('com.google.gwt.i18n.client', 'LocaleInfo', 232);
function $clinit_NumberFormat(){
  $clinit_NumberFormat = emptyMethod;
  $getNumberConstants(($clinit_LocaleInfo() , $clinit_LocaleInfo() , instance_2));
}

function $addExponent(this$static, digits){
  var exponentDigits, i;
  digits.string += 'E';
  if (this$static.exponent < 0) {
    this$static.exponent = -this$static.exponent;
    digits.string += '-';
  }
  exponentDigits = '' + this$static.exponent;
  for (i = exponentDigits.length; i < this$static.minExponentDigits; ++i) {
    digits.string += '0';
  }
  digits.string += exponentDigits;
}

function $addZeroAndDecimal(this$static, digits, decimalSeparator){
  if (this$static.digitsLength == 0) {
    $insert_0(digits, 0, String.fromCharCode(48));
    ++this$static.decimalPosition;
    ++this$static.digitsLength;
  }
  if (this$static.decimalPosition < this$static.digitsLength || this$static.decimalSeparatorAlwaysShown) {
    $insert_0(digits, this$static.decimalPosition, String.fromCharCode(decimalSeparator));
    ++this$static.digitsLength;
  }
}

function $adjustFractionDigits(this$static, digits){
  var requiredDigits, toRemove;
  requiredDigits = this$static.decimalPosition + this$static.minimumFractionDigits;
  if (this$static.digitsLength < requiredDigits) {
    while (this$static.digitsLength < requiredDigits) {
      digits.string += '0';
      ++this$static.digitsLength;
    }
  }
   else {
    toRemove = this$static.decimalPosition + this$static.maximumFractionDigits;
    toRemove > this$static.digitsLength && (toRemove = this$static.digitsLength);
    while (toRemove > requiredDigits && $charAt_0(digits.string, toRemove - 1) == 48) {
      --toRemove;
    }
    if (toRemove < this$static.digitsLength) {
      $delete(digits, toRemove, this$static.digitsLength);
      this$static.digitsLength = toRemove;
    }
  }
}

function $computeExponent(this$static, digits){
  var remainder, strip;
  strip = 0;
  while (strip < this$static.digitsLength - 1 && $charAt_0(digits.string, strip) == 48) {
    ++strip;
  }
  if (strip > 0) {
    $replace0(digits, 0, strip, '');
    this$static.digitsLength -= strip;
    this$static.exponent -= strip;
  }
  if (this$static.maximumIntegerDigits > this$static.minimumIntegerDigits && this$static.maximumIntegerDigits > 0) {
    this$static.exponent += this$static.decimalPosition - 1;
    remainder = this$static.exponent % this$static.maximumIntegerDigits;
    remainder < 0 && (remainder += this$static.maximumIntegerDigits);
    this$static.decimalPosition = remainder + 1;
    this$static.exponent -= remainder;
  }
   else {
    this$static.exponent += this$static.decimalPosition - this$static.minimumIntegerDigits;
    this$static.decimalPosition = this$static.minimumIntegerDigits;
  }
  if (this$static.digitsLength == 1 && $charAt_0(digits.string, 0) == 48) {
    this$static.exponent = 0;
    this$static.decimalPosition = this$static.minimumIntegerDigits;
  }
}

function $format(this$static, number){
  var buf, isNegative, preRound, scale;
  if (isNaN(number)) {
    return 'NaN';
  }
  isNegative = number < 0 || number == 0 && 1 / number < 0;
  isNegative && (number = -number);
  buf = new StringBuilder;
  if (!isNaN(number) && !isFinite(number)) {
    $append_4(buf, isNegative?this$static.negativePrefix:this$static.positivePrefix);
    buf.string += '\u221E';
    $append_4(buf, isNegative?this$static.negativeSuffix:this$static.positiveSuffix);
    return buf.string;
  }
  number *= this$static.multiplier;
  scale = toScaledString(buf, number);
  preRound = buf.string.length + scale + this$static.maximumFractionDigits + 3;
  if (preRound > 0 && preRound < buf.string.length && $charAt_0(buf.string, preRound) == 57) {
    $propagateCarry(this$static, buf, preRound - 1);
    scale += buf.string.length - preRound;
    $delete(buf, preRound, buf.string.length);
  }
  $format_2(this$static, isNegative, buf, scale);
  return buf.string;
}

function $format_0(this$static, value_0){
  var buf, isNegative;
  isNegative = compare_0(value_0, 0) < 0;
  isNegative && (value_0 = neg_0(value_0));
  value_0 = mul_0(value_0, this$static.multiplier);
  buf = new StringBuilder;
  buf.string += '' + toString_7(value_0);
  $format_2(this$static, isNegative, buf, 0);
  return buf.string;
}

function $format_1(this$static, number){
  var bigDec, bigInt, buf, isNegative;
  if (instanceOf(number, 26)) {
    bigDec = castTo(number, 26);
    isNegative = $signum(bigDec) < 0;
    isNegative && (bigDec = $negate(bigDec));
    bigDec = $multiply(bigDec, valueOf_8(this$static.multiplier));
    buf = new StringBuilder;
    $append_4(buf, toDecimalScaledString_0((!bigDec.intVal && (bigDec.intVal = valueOf_10(fromDouble_0(bigDec.smallValue))) , bigDec.intVal), 0));
    $format_2(this$static, isNegative, buf, -round_int(bigDec.scale));
    return buf.string;
  }
   else if (instanceOf(number, 10)) {
    bigInt = castTo(number, 10);
    isNegative = bigInt.sign < 0;
    isNegative && (bigInt = bigInt.sign == 0?bigInt:new BigInteger_1(-bigInt.sign, bigInt.numberLength, bigInt.digits));
    bigInt = $multiply_0(bigInt, valueOf_10(this$static.multiplier));
    buf = new StringBuilder;
    $append_4(buf, toDecimalScaledString_0(bigInt, 0));
    $format_2(this$static, isNegative, buf, 0);
    return buf.string;
  }
   else 
    return instanceOf(number, 61)?$format_0(this$static, instanceOfDouble(number)?fromDouble_0((checkCriticalNotNull(number) , number)):number.longValue()):$format(this$static, instanceOfDouble(number)?(checkCriticalNotNull(number) , number):number.doubleValue());
}

function $format_2(this$static, isNegative, digits, scale){
  var currentGroupingSize, decimalSeparator, groupingSeparator, useExponent, zeroChar;
  if (this$static.isCurrencyFormat) {
    decimalSeparator = (checkCriticalStringElementIndex(0, '.'.length) , '.'.charCodeAt(0));
    groupingSeparator = (checkCriticalStringElementIndex(0, ','.length) , ','.charCodeAt(0));
  }
   else {
    decimalSeparator = (checkCriticalStringElementIndex(0, '.'.length) , '.'.charCodeAt(0));
    groupingSeparator = (checkCriticalStringElementIndex(0, ','.length) , ','.charCodeAt(0));
  }
  this$static.exponent = 0;
  this$static.digitsLength = digits.string.length;
  this$static.decimalPosition = this$static.digitsLength + scale;
  useExponent = this$static.useExponentialNotation;
  currentGroupingSize = this$static.groupingSize;
  this$static.decimalPosition > 1024 && (useExponent = true);
  useExponent && $computeExponent(this$static, digits);
  $processLeadingZeros(this$static, digits);
  $roundValue(this$static, digits);
  $insertGroupingSeparators(this$static, digits, groupingSeparator, currentGroupingSize);
  $adjustFractionDigits(this$static, digits);
  $addZeroAndDecimal(this$static, digits, decimalSeparator);
  useExponent && $addExponent(this$static, digits);
  zeroChar = (checkCriticalStringElementIndex(0, '0'.length) , '0'.charCodeAt(0));
  zeroChar != 48 && $localizeDigits(digits, zeroChar);
  $insert_0(digits, 0, isNegative?this$static.negativePrefix:this$static.positivePrefix);
  $append_4(digits, isNegative?this$static.negativeSuffix:this$static.positiveSuffix);
}

function $getDigit(ch_0){
  var zeroChar;
  if (48 <= ch_0 && ch_0 <= 57) {
    return ch_0 - 48;
  }
   else {
    zeroChar = (checkCriticalStringElementIndex(0, '0'.length) , '0'.charCodeAt(0));
    return zeroChar <= ch_0 && ch_0 <= zeroChar + 9?ch_0 - zeroChar:-1;
  }
}

function $insertGroupingSeparators(this$static, digits, groupingSeparator, g){
  var i;
  if (g > 0) {
    for (i = g; i < this$static.decimalPosition; i += g + 1) {
      $insert_0(digits, this$static.decimalPosition - i, String.fromCharCode(groupingSeparator));
      ++this$static.decimalPosition;
      ++this$static.digitsLength;
    }
  }
}

function $localizeDigits(digits, zero){
  var ch_0, i, n;
  n = digits.string.length;
  for (i = 0; i < n; ++i) {
    ch_0 = $charAt_0(digits.string, i);
    ch_0 >= 48 && ch_0 <= 57 && $setCharAt(digits, i, ch_0 - 48 + zero & $intern_11);
  }
}

function $parse(this$static, text_0){
  var pos, result;
  pos = stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_2, 20, 15, [0]);
  result = $parse_0(this$static, text_0, pos);
  if (pos[0] == 0 || pos[0] != text_0.length) {
    throw toJs(new NumberFormatException(text_0));
  }
  return result;
}

function $parse_0(this$static, text_0, inOutPos){
  var gotNegative, gotNegativePrefix, gotNegativeSuffix, gotPositive, gotPositivePrefix, gotPositiveSuffix, ret, tempPos, valueOnly;
  ret = 0;
  gotPositivePrefix = $startsWith(text_0, this$static.positivePrefix, inOutPos[0]);
  gotNegativePrefix = $startsWith(text_0, this$static.negativePrefix, inOutPos[0]);
  gotPositiveSuffix = $endsWith(text_0, this$static.positiveSuffix);
  gotNegativeSuffix = $endsWith(text_0, this$static.negativeSuffix);
  gotPositive = gotPositivePrefix && gotPositiveSuffix;
  gotNegative = gotNegativePrefix && gotNegativeSuffix;
  if (gotPositive && gotNegative) {
    this$static.positivePrefix.length > this$static.negativePrefix.length?(gotNegative = false):this$static.positivePrefix.length < this$static.negativePrefix.length?(gotPositive = false):this$static.positiveSuffix.length > this$static.negativeSuffix.length?(gotNegative = false):this$static.positiveSuffix.length < this$static.negativeSuffix.length?(gotPositive = false):(gotNegative = false);
  }
   else if (!gotPositive && !gotNegative) {
    throw toJs(new NumberFormatException(text_0 + ' does not have either positive or negative affixes'));
  }
  valueOnly = null;
  if (gotPositive) {
    inOutPos[0] += this$static.positivePrefix.length;
    valueOnly = $substring_0(text_0, inOutPos[0], text_0.length - this$static.positiveSuffix.length);
  }
   else {
    inOutPos[0] += this$static.negativePrefix.length;
    valueOnly = $substring_0(text_0, inOutPos[0], text_0.length - this$static.negativeSuffix.length);
  }
  if ($equals_1(valueOnly, '\u221E')) {
    inOutPos[0] += '\u221E'.length;
    ret = Infinity;
  }
   else if ($equals_1(valueOnly, 'NaN')) {
    inOutPos[0] += 'NaN'.length;
    ret = NaN;
  }
   else {
    tempPos = stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_2, 20, 15, [0]);
    ret = $parseNumber(this$static, valueOnly, tempPos);
    inOutPos[0] += tempPos[0];
  }
  gotPositive?(inOutPos[0] += this$static.positiveSuffix.length):gotNegative && (inOutPos[0] += this$static.negativeSuffix.length);
  gotNegative && (ret = -ret);
  return ret;
}

function $parseAffix(this$static, pattern, start_0, affix, inNegativePattern){
  var ch_0, inQuote, len, pos;
  $delete(affix, 0, affix.string.length);
  inQuote = false;
  len = pattern.length;
  for (pos = start_0; pos < len; ++pos) {
    ch_0 = (checkCriticalStringElementIndex(pos, pattern.length) , pattern.charCodeAt(pos));
    if (ch_0 == 39) {
      if (pos + 1 < len && (checkCriticalStringElementIndex(pos + 1, pattern.length) , pattern.charCodeAt(pos + 1) == 39)) {
        ++pos;
        affix.string += "'";
      }
       else {
        inQuote = !inQuote;
      }
      continue;
    }
    if (inQuote) {
      affix.string += String.fromCharCode(ch_0);
    }
     else {
      switch (ch_0) {
        case 35:
        case 48:
        case 44:
        case 46:
        case 59:
          return pos - start_0;
        case 164:
          this$static.isCurrencyFormat = true;
          if (pos + 1 < len && (checkCriticalStringElementIndex(pos + 1, pattern.length) , pattern.charCodeAt(pos + 1) == 164)) {
            ++pos;
            if (pos < len - 2 && (checkCriticalStringElementIndex(pos + 1, pattern.length) , pattern.charCodeAt(pos + 1) == 164) && (checkCriticalStringElementIndex(pos + 2, pattern.length) , pattern.charCodeAt(pos + 2) == 164)) {
              pos += 2;
              $append_4(affix, $getSimpleCurrencySymbol(this$static.currencyData));
            }
             else {
              $append_4(affix, this$static.currencyData[0]);
            }
          }
           else {
            $append_4(affix, this$static.currencyData[1]);
          }

          break;
        case 37:
          if (!inNegativePattern) {
            if (this$static.multiplier != 1) {
              throw toJs(new IllegalArgumentException_0('Too many percent/per mille characters in pattern "' + pattern + '"'));
            }
            this$static.multiplier = 100;
          }

          affix.string += '%';
          break;
        case 8240:
          if (!inNegativePattern) {
            if (this$static.multiplier != 1) {
              throw toJs(new IllegalArgumentException_0('Too many percent/per mille characters in pattern "' + pattern + '"'));
            }
            this$static.multiplier = 1000;
          }

          affix.string += '\u2030';
          break;
        case 45:
          affix.string += '-';
          break;
        default:affix.string += String.fromCharCode(ch_0);
      }
    }
  }
  return len - start_0;
}

function $parseNumber(this$static, text_0, pos){
  var ch_0, decimal, digit, grouping, normalizedText, ret, sawDecimal, sawDigit, sawExponent, scale;
  sawDecimal = false;
  sawExponent = false;
  sawDigit = false;
  scale = 1;
  decimal = this$static.isCurrencyFormat?'.':'.';
  grouping = this$static.isCurrencyFormat?',':',';
  normalizedText = new StringBuilder;
  for (; pos[0] < text_0.length; ++pos[0]) {
    ch_0 = $charAt_0(text_0, pos[0]);
    digit = $getDigit(ch_0);
    if (digit >= 0 && digit <= 9) {
      $append_1(normalizedText, digit + 48 & $intern_11);
      sawDigit = true;
    }
     else if (ch_0 == (checkCriticalStringElementIndex(0, decimal.length) , decimal.charCodeAt(0))) {
      if (sawDecimal || sawExponent) {
        break;
      }
      normalizedText.string += '.';
      sawDecimal = true;
    }
     else if (ch_0 == (checkCriticalStringElementIndex(0, grouping.length) , grouping.charCodeAt(0))) {
      if (sawDecimal || sawExponent) {
        break;
      }
      continue;
    }
     else if (ch_0 == (checkCriticalStringElementIndex(0, 'E'.length) , 'E'.charCodeAt(0))) {
      if (sawExponent) {
        break;
      }
      normalizedText.string += 'E';
      sawExponent = true;
    }
     else if (ch_0 == 43 || ch_0 == 45) {
      normalizedText.string += String.fromCharCode(ch_0);
    }
     else if (ch_0 == (checkCriticalStringElementIndex(0, '%'.length) , '%'.charCodeAt(0))) {
      if (scale != 1) {
        break;
      }
      scale = 100;
      if (sawDigit) {
        ++pos[0];
        break;
      }
    }
     else if (ch_0 == (checkCriticalStringElementIndex(0, '\u2030'.length) , '\u2030'.charCodeAt(0))) {
      if (scale != 1) {
        break;
      }
      scale = 1000;
      if (sawDigit) {
        ++pos[0];
        break;
      }
    }
     else {
      break;
    }
  }
  try {
    ret = __parseAndValidateDouble(normalizedText.string);
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 24)) {
      throw toJs(new NumberFormatException(text_0));
    }
     else 
      throw toJs($e0);
  }
  ret = ret / scale;
  return ret;
}

function $parsePattern(this$static, pattern){
  var affix, pos;
  pos = 0;
  affix = new StringBuilder;
  pos += $parseAffix(this$static, pattern, pos, affix, false);
  this$static.positivePrefix = affix.string;
  pos += $parseTrunk(this$static, pattern, pos, false);
  pos += $parseAffix(this$static, pattern, pos, affix, false);
  this$static.positiveSuffix = affix.string;
  if (pos < pattern.length && (checkCriticalStringElementIndex(pos, pattern.length) , pattern.charCodeAt(pos) == 59)) {
    ++pos;
    pos += $parseAffix(this$static, pattern, pos, affix, true);
    this$static.negativePrefix = affix.string;
    pos += $parseTrunk(this$static, pattern, pos, true);
    pos += $parseAffix(this$static, pattern, pos, affix, true);
    this$static.negativeSuffix = affix.string;
  }
   else {
    this$static.negativePrefix = '-' + this$static.positivePrefix;
    this$static.negativeSuffix = this$static.positiveSuffix;
  }
}

function $parseTrunk(this$static, pattern, start_0, ignorePattern){
  var ch_0, decimalPos, digitLeftCount, digitRightCount, effectiveDecimalPos, groupingCount, len, loop, n, pos, totalDigits, zeroDigitCount;
  decimalPos = -1;
  digitLeftCount = 0;
  zeroDigitCount = 0;
  digitRightCount = 0;
  groupingCount = -1;
  len = pattern.length;
  pos = start_0;
  loop = true;
  for (; pos < len && loop; ++pos) {
    ch_0 = (checkCriticalStringElementIndex(pos, pattern.length) , pattern.charCodeAt(pos));
    switch (ch_0) {
      case 35:
        zeroDigitCount > 0?++digitRightCount:++digitLeftCount;
        groupingCount >= 0 && decimalPos < 0 && ++groupingCount;
        break;
      case 48:
        if (digitRightCount > 0) {
          throw toJs(new IllegalArgumentException_0("Unexpected '0' in pattern \"" + pattern + '"'));
        }

        ++zeroDigitCount;
        groupingCount >= 0 && decimalPos < 0 && ++groupingCount;
        break;
      case 44:
        groupingCount = 0;
        break;
      case 46:
        if (decimalPos >= 0) {
          throw toJs(new IllegalArgumentException_0('Multiple decimal separators in pattern "' + pattern + '"'));
        }

        decimalPos = digitLeftCount + zeroDigitCount + digitRightCount;
        break;
      case 69:
        if (!ignorePattern) {
          if (this$static.useExponentialNotation) {
            throw toJs(new IllegalArgumentException_0('Multiple exponential symbols in pattern "' + pattern + '"'));
          }
          this$static.useExponentialNotation = true;
          this$static.minExponentDigits = 0;
        }

        while (pos + 1 < len && (checkCriticalStringElementIndex(pos + 1, pattern.length) , pattern.charCodeAt(pos + 1) == 48)) {
          ++pos;
          ignorePattern || ++this$static.minExponentDigits;
        }

        if (!ignorePattern && digitLeftCount + zeroDigitCount < 1 || this$static.minExponentDigits < 1) {
          throw toJs(new IllegalArgumentException_0('Malformed exponential pattern "' + pattern + '"'));
        }

        loop = false;
        break;
      default:--pos;
        loop = false;
    }
  }
  if (zeroDigitCount == 0 && digitLeftCount > 0 && decimalPos >= 0) {
    n = decimalPos;
    n == 0 && ++n;
    digitRightCount = digitLeftCount - n;
    digitLeftCount = n - 1;
    zeroDigitCount = 1;
  }
  if (decimalPos < 0 && digitRightCount > 0 || decimalPos >= 0 && (decimalPos < digitLeftCount || decimalPos > digitLeftCount + zeroDigitCount) || groupingCount == 0) {
    throw toJs(new IllegalArgumentException_0('Malformed pattern "' + pattern + '"'));
  }
  if (ignorePattern) {
    return pos - start_0;
  }
  totalDigits = digitLeftCount + zeroDigitCount + digitRightCount;
  this$static.maximumFractionDigits = decimalPos >= 0?totalDigits - decimalPos:0;
  if (decimalPos >= 0) {
    this$static.minimumFractionDigits = digitLeftCount + zeroDigitCount - decimalPos;
    this$static.minimumFractionDigits < 0 && (this$static.minimumFractionDigits = 0);
  }
  effectiveDecimalPos = decimalPos >= 0?decimalPos:totalDigits;
  this$static.minimumIntegerDigits = effectiveDecimalPos - digitLeftCount;
  if (this$static.useExponentialNotation) {
    this$static.maximumIntegerDigits = digitLeftCount + this$static.minimumIntegerDigits;
    this$static.maximumFractionDigits == 0 && this$static.minimumIntegerDigits == 0 && (this$static.minimumIntegerDigits = 1);
  }
  this$static.groupingSize = groupingCount > 0?groupingCount:0;
  this$static.decimalSeparatorAlwaysShown = decimalPos == 0 || decimalPos == totalDigits;
  return pos - start_0;
}

function $processLeadingZeros(this$static, digits){
  var i, prefix, strip;
  if (this$static.decimalPosition > this$static.digitsLength) {
    while (this$static.digitsLength < this$static.decimalPosition) {
      digits.string += '0';
      ++this$static.digitsLength;
    }
  }
  if (!this$static.useExponentialNotation) {
    if (this$static.decimalPosition < this$static.minimumIntegerDigits) {
      prefix = new StringBuilder;
      while (this$static.decimalPosition < this$static.minimumIntegerDigits) {
        prefix.string += '0';
        ++this$static.decimalPosition;
        ++this$static.digitsLength;
      }
      $insert_0(digits, 0, prefix.string);
    }
     else if (this$static.decimalPosition > this$static.minimumIntegerDigits) {
      strip = this$static.decimalPosition - this$static.minimumIntegerDigits;
      for (i = 0; i < strip; ++i) {
        if ($charAt_0(digits.string, i) != 48) {
          strip = i;
          break;
        }
      }
      if (strip > 0) {
        $replace0(digits, 0, strip, '');
        this$static.digitsLength -= strip;
        this$static.decimalPosition -= strip;
      }
    }
  }
}

function $propagateCarry(this$static, digits, i){
  var carry, digit;
  carry = true;
  while (carry && i >= 0) {
    digit = $charAt_0(digits.string, i);
    if (digit == 57) {
      $setCharAt(digits, i--, 48);
    }
     else {
      $setCharAt(digits, i, digit + 1 & $intern_11);
      carry = false;
    }
  }
  if (carry) {
    $insert_0(digits, 0, String.fromCharCode(49));
    ++this$static.decimalPosition;
    ++this$static.digitsLength;
  }
}

function $roundValue(this$static, digits){
  var i;
  if (this$static.digitsLength > this$static.decimalPosition + this$static.maximumFractionDigits && $charAt(digits, this$static.decimalPosition + this$static.maximumFractionDigits) >= 53) {
    i = this$static.decimalPosition + this$static.maximumFractionDigits - 1;
    $propagateCarry(this$static, digits, i);
  }
}

function NumberFormat(cdata, userSuppliedPattern){
  if (!cdata) {
    throw toJs(new IllegalArgumentException_0('Unknown currency code'));
  }
  this.pattern = '#,##0.###';
  this.currencyData = cdata;
  $parsePattern(this, this.pattern);
  if (!userSuppliedPattern && this.isCurrencyFormat) {
    this.minimumFractionDigits = this.currencyData[2] & 7;
    this.maximumFractionDigits = this.minimumFractionDigits;
  }
}

function NumberFormat_0(cdata){
  $clinit_NumberFormat();
  NumberFormat.call(this, cdata, false);
}

function toScaledString(buf, val){
  var dot, expDigits, expIdx, scale, startLen;
  startLen = buf.string.length;
  $append_4(buf, val.toPrecision(20));
  scale = 0;
  expIdx = $indexOf_1(buf.string, 'e', startLen);
  expIdx < 0 && (expIdx = $indexOf_1(buf.string, 'E', startLen));
  if (expIdx >= 0) {
    expDigits = expIdx + 1;
    expDigits < buf.string.length && $charAt_0(buf.string, expDigits) == 43 && ++expDigits;
    expDigits < buf.string.length && (scale = __parseAndValidateInt($substring(buf.string, expDigits)));
    $delete(buf, expIdx, buf.string.length);
  }
  dot = $indexOf_1(buf.string, '.', startLen);
  if (dot >= 0) {
    $replace0(buf, dot, dot + 1, '');
    scale -= buf.string.length - dot;
  }
  return scale;
}

defineClass(89, 1, {}, NumberFormat_0);
_.decimalPosition = 0;
_.decimalSeparatorAlwaysShown = false;
_.digitsLength = 0;
_.exponent = 0;
_.groupingSize = 3;
_.isCurrencyFormat = false;
_.maximumFractionDigits = 3;
_.maximumIntegerDigits = 40;
_.minExponentDigits = 0;
_.minimumFractionDigits = 0;
_.minimumIntegerDigits = 1;
_.multiplier = 1;
_.negativePrefix = '-';
_.negativeSuffix = '';
_.positivePrefix = '';
_.positiveSuffix = '';
_.useExponentialNotation = false;
var cachedDecimalFormat;
var Lcom_google_gwt_i18n_client_NumberFormat_2_classLit = createForClass('com.google.gwt.i18n.client', 'NumberFormat', 89);
function NumberConstantsImpl_(){
}

defineClass(412, 1, {}, NumberConstantsImpl_);
var Lcom_google_gwt_i18n_client_constants_NumberConstantsImpl_1_2_classLit = createForClass('com.google.gwt.i18n.client.constants', 'NumberConstantsImpl_', 412);
function $getSimpleCurrencySymbol(this$static){
  return this$static[4] || this$static[1];
}

function canSet(array, value_0){
  var elementTypeCategory;
  switch (getElementTypeCategory(array)) {
    case 6:
      return instanceOfString(value_0);
    case 7:
      return instanceOfDouble(value_0);
    case 8:
      return instanceOfBoolean(value_0);
    case 3:
      return Array.isArray(value_0) && (elementTypeCategory = getElementTypeCategory(value_0) , !(elementTypeCategory >= 14 && elementTypeCategory <= 16));
    case 11:
      return value_0 != null && typeof value_0 === 'function';
    case 12:
      return value_0 != null && (typeof value_0 === 'object' || typeof value_0 == 'function');
    case 0:
      return canCast(value_0, array.__elementTypeId$);
    case 2:
      return isJsObjectOrFunction(value_0) && !(value_0.typeMarker === typeMarkerFn);
    case 1:
      return isJsObjectOrFunction(value_0) && !(value_0.typeMarker === typeMarkerFn) || canCast(value_0, array.__elementTypeId$);
    default:return true;
  }
}

function getClassLiteralForArray(clazz, dimensions){
  return getClassLiteralForArray_0(clazz, dimensions);
}

function getElementTypeCategory(array){
  return array.__elementTypeCategory$ == null?10:array.__elementTypeCategory$;
}

function initUnidimensionalArray(leafClassLiteral, castableTypeMap, elementTypeId, length_0, elementTypeCategory, dimensions){
  var result;
  result = initializeArrayElementsWithDefaults(elementTypeCategory, length_0);
  elementTypeCategory != 10 && stampJavaTypeInfo(getClassLiteralForArray(leafClassLiteral, dimensions), castableTypeMap, elementTypeId, elementTypeCategory, result);
  return result;
}

function initializeArrayElementsWithDefaults(elementTypeCategory, length_0){
  var array = new Array(length_0);
  var initValue;
  switch (elementTypeCategory) {
    case 14:
    case 15:
      initValue = 0;
      break;
    case 16:
      initValue = false;
      break;
    default:return array;
  }
  for (var i = 0; i < length_0; ++i) {
    array[i] = initValue;
  }
  return array;
}

function isJavaArray(src_0){
  return Array.isArray(src_0) && src_0.typeMarker === typeMarkerFn;
}

function setCheck(array, index_0, value_0){
  checkCriticalArrayType(value_0 == null || canSet(array, value_0));
  return array[index_0] = value_0;
}

function stampJavaTypeInfo(arrayClass, castableTypeMap, elementTypeId, elementTypeCategory, array){
  array.___clazz = arrayClass;
  array.castableTypeMap = castableTypeMap;
  array.typeMarker = typeMarkerFn;
  array.__elementTypeId$ = elementTypeId;
  array.__elementTypeCategory$ = elementTypeCategory;
  return array;
}

function create(value_0){
  var a0, a1, a2;
  a0 = value_0 & $intern_12;
  a1 = value_0 >> 22 & $intern_12;
  a2 = value_0 < 0?$intern_13:0;
  return create0(a0, a1, a2);
}

function create_0(a){
  return create0(a.l, a.m, a.h);
}

function create0(l, m, h){
  return {l:l, m:m, h:h};
}

function divMod(a, b, computeRemainder){
  var aIsCopy, aIsMinValue, aIsNegative, bpower, c, negative;
  if (b.l == 0 && b.m == 0 && b.h == 0) {
    throw toJs(new ArithmeticException('divide by zero'));
  }
  if (a.l == 0 && a.m == 0 && a.h == 0) {
    computeRemainder && (remainder_0 = create0(0, 0, 0));
    return create0(0, 0, 0);
  }
  if (b.h == $intern_14 && b.m == 0 && b.l == 0) {
    return divModByMinValue(a, computeRemainder);
  }
  negative = false;
  if (b.h >> 19 != 0) {
    b = neg(b);
    negative = !negative;
  }
  bpower = powerOfTwo(b);
  aIsNegative = false;
  aIsMinValue = false;
  aIsCopy = false;
  if (a.h == $intern_14 && a.m == 0 && a.l == 0) {
    aIsMinValue = true;
    aIsNegative = true;
    if (bpower == -1) {
      a = create_0(($clinit_BigLongLib$Const() , MAX_VALUE));
      aIsCopy = true;
      negative = !negative;
    }
     else {
      c = shr(a, bpower);
      negative && negate(c);
      computeRemainder && (remainder_0 = create0(0, 0, 0));
      return c;
    }
  }
   else if (a.h >> 19 != 0) {
    aIsNegative = true;
    a = neg(a);
    aIsCopy = true;
    negative = !negative;
  }
  if (bpower != -1) {
    return divModByShift(a, bpower, negative, aIsNegative, computeRemainder);
  }
  if (compare(a, b) < 0) {
    computeRemainder && (aIsNegative?(remainder_0 = neg(a)):(remainder_0 = create0(a.l, a.m, a.h)));
    return create0(0, 0, 0);
  }
  return divModHelper(aIsCopy?a:create0(a.l, a.m, a.h), b, negative, aIsNegative, aIsMinValue, computeRemainder);
}

function divModByMinValue(a, computeRemainder){
  if (a.h == $intern_14 && a.m == 0 && a.l == 0) {
    computeRemainder && (remainder_0 = create0(0, 0, 0));
    return create_0(($clinit_BigLongLib$Const() , ONE));
  }
  computeRemainder && (remainder_0 = create0(a.l, a.m, a.h));
  return create0(0, 0, 0);
}

function divModByShift(a, bpower, negative, aIsNegative, computeRemainder){
  var c;
  c = shr(a, bpower);
  negative && negate(c);
  if (computeRemainder) {
    a = maskRight(a, bpower);
    aIsNegative?(remainder_0 = neg(a)):(remainder_0 = create0(a.l, a.m, a.h));
  }
  return c;
}

function divModHelper(a, b, negative, aIsNegative, aIsMinValue, computeRemainder){
  var bshift, gte, quotient, shift_0, a1, a2, a0;
  shift_0 = numberOfLeadingZeros(b) - numberOfLeadingZeros(a);
  bshift = shl(b, shift_0);
  quotient = create0(0, 0, 0);
  while (shift_0 >= 0) {
    gte = trialSubtract(a, bshift);
    if (gte) {
      shift_0 < 22?(quotient.l |= 1 << shift_0 , undefined):shift_0 < 44?(quotient.m |= 1 << shift_0 - 22 , undefined):(quotient.h |= 1 << shift_0 - 44 , undefined);
      if (a.l == 0 && a.m == 0 && a.h == 0) {
        break;
      }
    }
    a1 = bshift.m;
    a2 = bshift.h;
    a0 = bshift.l;
    bshift.h = a2 >>> 1;
    bshift.m = a1 >>> 1 | (a2 & 1) << 21;
    bshift.l = a0 >>> 1 | (a1 & 1) << 21;
    --shift_0;
  }
  negative && negate(quotient);
  if (computeRemainder) {
    if (aIsNegative) {
      remainder_0 = neg(a);
      aIsMinValue && (remainder_0 = sub_0(remainder_0, ($clinit_BigLongLib$Const() , ONE)));
    }
     else {
      remainder_0 = create0(a.l, a.m, a.h);
    }
  }
  return quotient;
}

function maskRight(a, bits){
  var b0, b1, b2;
  if (bits <= 22) {
    b0 = a.l & (1 << bits) - 1;
    b1 = b2 = 0;
  }
   else if (bits <= 44) {
    b0 = a.l;
    b1 = a.m & (1 << bits - 22) - 1;
    b2 = 0;
  }
   else {
    b0 = a.l;
    b1 = a.m;
    b2 = a.h & (1 << bits - 44) - 1;
  }
  return create0(b0, b1, b2);
}

function negate(a){
  var neg0, neg1, neg2;
  neg0 = ~a.l + 1 & $intern_12;
  neg1 = ~a.m + (neg0 == 0?1:0) & $intern_12;
  neg2 = ~a.h + (neg0 == 0 && neg1 == 0?1:0) & $intern_13;
  a.l = neg0;
  a.m = neg1;
  a.h = neg2;
}

function numberOfLeadingZeros(a){
  var b1, b2;
  b2 = numberOfLeadingZeros_0(a.h);
  if (b2 == 32) {
    b1 = numberOfLeadingZeros_0(a.m);
    return b1 == 32?numberOfLeadingZeros_0(a.l) + 32:b1 + 20 - 10;
  }
   else {
    return b2 - 12;
  }
}

function powerOfTwo(a){
  var h, l, m;
  l = a.l;
  if ((l & l - 1) != 0) {
    return -1;
  }
  m = a.m;
  if ((m & m - 1) != 0) {
    return -1;
  }
  h = a.h;
  if ((h & h - 1) != 0) {
    return -1;
  }
  if (h == 0 && m == 0 && l == 0) {
    return -1;
  }
  if (h == 0 && m == 0 && l != 0) {
    return numberOfTrailingZeros(l);
  }
  if (h == 0 && m != 0 && l == 0) {
    return numberOfTrailingZeros(m) + 22;
  }
  if (h != 0 && m == 0 && l == 0) {
    return numberOfTrailingZeros(h) + 44;
  }
  return -1;
}

function toDoubleHelper(a){
  return a.l + a.m * $intern_15 + a.h * $intern_16;
}

function trialSubtract(a, b){
  var sum0, sum1, sum2;
  sum2 = a.h - b.h;
  if (sum2 < 0) {
    return false;
  }
  sum0 = a.l - b.l;
  sum1 = a.m - b.m + (sum0 >> 22);
  sum2 += sum1 >> 22;
  if (sum2 < 0) {
    return false;
  }
  a.l = sum0 & $intern_12;
  a.m = sum1 & $intern_12;
  a.h = sum2 & $intern_13;
  return true;
}

var remainder_0;
function add_1(a, b){
  var sum0, sum1, sum2;
  sum0 = a.l + b.l;
  sum1 = a.m + b.m + (sum0 >> 22);
  sum2 = a.h + b.h + (sum1 >> 22);
  return create0(sum0 & $intern_12, sum1 & $intern_12, sum2 & $intern_13);
}

function and(a, b){
  return create0(a.l & b.l, a.m & b.m, a.h & b.h);
}

function compare(a, b){
  var a0, a1, a2, b0, b1, b2, signA, signB;
  signA = a.h >> 19;
  signB = b.h >> 19;
  if (signA != signB) {
    return signB - signA;
  }
  a2 = a.h;
  b2 = b.h;
  if (a2 != b2) {
    return a2 - b2;
  }
  a1 = a.m;
  b1 = b.m;
  if (a1 != b1) {
    return a1 - b1;
  }
  a0 = a.l;
  b0 = b.l;
  return a0 - b0;
}

function fromDouble(value_0){
  var a0, a1, a2, negative, result;
  if (isNaN(value_0)) {
    return $clinit_BigLongLib$Const() , ZERO;
  }
  if (value_0 < -9223372036854775808) {
    return $clinit_BigLongLib$Const() , MIN_VALUE;
  }
  if (value_0 >= 9223372036854775807) {
    return $clinit_BigLongLib$Const() , MAX_VALUE;
  }
  negative = false;
  if (value_0 < 0) {
    negative = true;
    value_0 = -value_0;
  }
  a2 = 0;
  if (value_0 >= $intern_16) {
    a2 = round_int(value_0 / $intern_16);
    value_0 -= a2 * $intern_16;
  }
  a1 = 0;
  if (value_0 >= $intern_15) {
    a1 = round_int(value_0 / $intern_15);
    value_0 -= a1 * $intern_15;
  }
  a0 = round_int(value_0);
  result = create0(a0, a1, a2);
  negative && negate(result);
  return result;
}

function mul(a, b){
  var a0, a1, a2, a3, a4, b0, b1, b2, b3, b4, c0, c00, c01, c1, c10, c11, c12, c13, c2, c22, c23, c24, p0, p1, p2, p3, p4;
  a0 = a.l & 8191;
  a1 = a.l >> 13 | (a.m & 15) << 9;
  a2 = a.m >> 4 & 8191;
  a3 = a.m >> 17 | (a.h & 255) << 5;
  a4 = (a.h & 1048320) >> 8;
  b0 = b.l & 8191;
  b1 = b.l >> 13 | (b.m & 15) << 9;
  b2 = b.m >> 4 & 8191;
  b3 = b.m >> 17 | (b.h & 255) << 5;
  b4 = (b.h & 1048320) >> 8;
  p0 = a0 * b0;
  p1 = a1 * b0;
  p2 = a2 * b0;
  p3 = a3 * b0;
  p4 = a4 * b0;
  if (b1 != 0) {
    p1 += a0 * b1;
    p2 += a1 * b1;
    p3 += a2 * b1;
    p4 += a3 * b1;
  }
  if (b2 != 0) {
    p2 += a0 * b2;
    p3 += a1 * b2;
    p4 += a2 * b2;
  }
  if (b3 != 0) {
    p3 += a0 * b3;
    p4 += a1 * b3;
  }
  b4 != 0 && (p4 += a0 * b4);
  c00 = p0 & $intern_12;
  c01 = (p1 & 511) << 13;
  c0 = c00 + c01;
  c10 = p0 >> 22;
  c11 = p1 >> 9;
  c12 = (p2 & 262143) << 4;
  c13 = (p3 & 31) << 17;
  c1 = c10 + c11 + c12 + c13;
  c22 = p2 >> 18;
  c23 = p3 >> 5;
  c24 = (p4 & 4095) << 8;
  c2 = c22 + c23 + c24;
  c1 += c0 >> 22;
  c0 &= $intern_12;
  c2 += c1 >> 22;
  c1 &= $intern_12;
  c2 &= $intern_13;
  return create0(c0, c1, c2);
}

function neg(a){
  var neg0, neg1, neg2;
  neg0 = ~a.l + 1 & $intern_12;
  neg1 = ~a.m + (neg0 == 0?1:0) & $intern_12;
  neg2 = ~a.h + (neg0 == 0 && neg1 == 0?1:0) & $intern_13;
  return create0(neg0, neg1, neg2);
}

function not(a){
  return create0(~a.l & $intern_12, ~a.m & $intern_12, ~a.h & $intern_13);
}

function or(a, b){
  return create0(a.l | b.l, a.m | b.m, a.h | b.h);
}

function shl(a, n){
  var res0, res1, res2;
  n &= 63;
  if (n < 22) {
    res0 = a.l << n;
    res1 = a.m << n | a.l >> 22 - n;
    res2 = a.h << n | a.m >> 22 - n;
  }
   else if (n < 44) {
    res0 = 0;
    res1 = a.l << n - 22;
    res2 = a.m << n - 22 | a.l >> 44 - n;
  }
   else {
    res0 = 0;
    res1 = 0;
    res2 = a.l << n - 44;
  }
  return create0(res0 & $intern_12, res1 & $intern_12, res2 & $intern_13);
}

function shr(a, n){
  var a2, negative, res0, res1, res2;
  n &= 63;
  a2 = a.h;
  negative = (a2 & $intern_14) != 0;
  negative && (a2 |= -1048576);
  if (n < 22) {
    res2 = a2 >> n;
    res1 = a.m >> n | a2 << 22 - n;
    res0 = a.l >> n | a.m << 22 - n;
  }
   else if (n < 44) {
    res2 = negative?$intern_13:0;
    res1 = a2 >> n - 22;
    res0 = a.m >> n - 22 | a2 << 44 - n;
  }
   else {
    res2 = negative?$intern_13:0;
    res1 = negative?$intern_12:0;
    res0 = a2 >> n - 44;
  }
  return create0(res0 & $intern_12, res1 & $intern_12, res2 & $intern_13);
}

function shru(a, n){
  var a2, res0, res1, res2;
  n &= 63;
  a2 = a.h & $intern_13;
  if (n < 22) {
    res2 = a2 >>> n;
    res1 = a.m >> n | a2 << 22 - n;
    res0 = a.l >> n | a.m << 22 - n;
  }
   else if (n < 44) {
    res2 = 0;
    res1 = a2 >>> n - 22;
    res0 = a.m >> n - 22 | a.h << 44 - n;
  }
   else {
    res2 = 0;
    res1 = 0;
    res0 = a2 >>> n - 44;
  }
  return create0(res0 & $intern_12, res1 & $intern_12, res2 & $intern_13);
}

function sub_0(a, b){
  var sum0, sum1, sum2;
  sum0 = a.l - b.l;
  sum1 = a.m - b.m + (sum0 >> 22);
  sum2 = a.h - b.h + (sum1 >> 22);
  return create0(sum0 & $intern_12, sum1 & $intern_12, sum2 & $intern_13);
}

function toDouble(a){
  if (compare(a, ($clinit_BigLongLib$Const() , ZERO)) < 0) {
    return -toDoubleHelper(neg(a));
  }
  return a.l + a.m * $intern_15 + a.h * $intern_16;
}

function toInt(a){
  return a.l | a.m << 22;
}

function toString_6(a){
  var digits, rem, res, tenPowerLong, zeroesNeeded;
  if (a.l == 0 && a.m == 0 && a.h == 0) {
    return '0';
  }
  if (a.h == $intern_14 && a.m == 0 && a.l == 0) {
    return '-9223372036854775808';
  }
  if (a.h >> 19 != 0) {
    return '-' + toString_6(neg(a));
  }
  rem = a;
  res = '';
  while (!(rem.l == 0 && rem.m == 0 && rem.h == 0)) {
    tenPowerLong = create($intern_17);
    rem = divMod(rem, tenPowerLong, true);
    digits = '' + toInt(remainder_0);
    if (!(rem.l == 0 && rem.m == 0 && rem.h == 0)) {
      zeroesNeeded = 9 - digits.length;
      for (; zeroesNeeded > 0; zeroesNeeded--) {
        digits = '0' + digits;
      }
    }
    res = digits + res;
  }
  return res;
}

function xor(a, b){
  return create0(a.l ^ b.l, a.m ^ b.m, a.h ^ b.h);
}

function $clinit_BigLongLib$Const(){
  $clinit_BigLongLib$Const = emptyMethod;
  MAX_VALUE = create0($intern_12, $intern_12, 524287);
  MIN_VALUE = create0(0, 0, $intern_14);
  ONE = create(1);
  create(2);
  ZERO = create(0);
}

var MAX_VALUE, MIN_VALUE, ONE, ZERO;
function toJava(e){
  var javaException;
  if (instanceOf(e, 6)) {
    return e;
  }
  javaException = e && e.__java$exception;
  if (!javaException) {
    javaException = new JavaScriptException(e);
    captureStackTrace(javaException);
  }
  return javaException;
}

function toJs(t){
  return t.backingJsObject;
}

function add_2(a, b){
  var result;
  if (isSmallLong0(a) && isSmallLong0(b)) {
    result = a + b;
    if ($intern_18 < result && result < $intern_16) {
      return result;
    }
  }
  return createLongEmul(add_1(isSmallLong0(a)?toBigLong(a):a, isSmallLong0(b)?toBigLong(b):b));
}

function and_0(a, b){
  return createLongEmul(and(isSmallLong0(a)?toBigLong(a):a, isSmallLong0(b)?toBigLong(b):b));
}

function compare_0(a, b){
  var result;
  if (isSmallLong0(a) && isSmallLong0(b)) {
    result = a - b;
    if (!isNaN(result)) {
      return result;
    }
  }
  return compare(isSmallLong0(a)?toBigLong(a):a, isSmallLong0(b)?toBigLong(b):b);
}

function createLongEmul(big_0){
  var a2;
  a2 = big_0.h;
  if (a2 == 0) {
    return big_0.l + big_0.m * $intern_15;
  }
  if (a2 == $intern_13) {
    return big_0.l + big_0.m * $intern_15 - $intern_16;
  }
  return big_0;
}

function div_0(a, b){
  var result;
  if (isSmallLong0(a) && isSmallLong0(b)) {
    result = a / b;
    if ($intern_18 < result && result < $intern_16) {
      return result < 0?$wnd.Math.ceil(result):$wnd.Math.floor(result);
    }
  }
  return createLongEmul(divMod(isSmallLong0(a)?toBigLong(a):a, isSmallLong0(b)?toBigLong(b):b, false));
}

function eq(a, b){
  return compare_0(a, b) == 0;
}

function fromDouble_0(value_0){
  if ($intern_18 < value_0 && value_0 < $intern_16) {
    return value_0 < 0?$wnd.Math.ceil(value_0):$wnd.Math.floor(value_0);
  }
  return createLongEmul(fromDouble(value_0));
}

function gt(a, b){
  return compare_0(a, b) > 0;
}

function gte_0(a, b){
  return compare_0(a, b) >= 0;
}

function isSmallLong0(value_0){
  return typeof value_0 === 'number';
}

function lt(a, b){
  return compare_0(a, b) < 0;
}

function lte(a, b){
  return compare_0(a, b) <= 0;
}

function mod(a, b){
  var result;
  if (isSmallLong0(a) && isSmallLong0(b)) {
    result = a % b;
    if ($intern_18 < result && result < $intern_16) {
      return result;
    }
  }
  return createLongEmul((divMod(isSmallLong0(a)?toBigLong(a):a, isSmallLong0(b)?toBigLong(b):b, true) , remainder_0));
}

function mul_0(a, b){
  var result;
  if (isSmallLong0(a) && isSmallLong0(b)) {
    result = a * b;
    if ($intern_18 < result && result < $intern_16) {
      return result;
    }
  }
  return createLongEmul(mul(isSmallLong0(a)?toBigLong(a):a, isSmallLong0(b)?toBigLong(b):b));
}

function neg_0(a){
  var result;
  if (isSmallLong0(a)) {
    result = 0 - a;
    if (!isNaN(result)) {
      return result;
    }
  }
  return createLongEmul(neg(a));
}

function or_0(a, b){
  return createLongEmul(or(isSmallLong0(a)?toBigLong(a):a, isSmallLong0(b)?toBigLong(b):b));
}

function shl_0(a, n){
  return createLongEmul(shl(isSmallLong0(a)?toBigLong(a):a, n));
}

function shr_0(a, n){
  return createLongEmul(shr(isSmallLong0(a)?toBigLong(a):a, n));
}

function shru_0(a, n){
  return createLongEmul(shru(isSmallLong0(a)?toBigLong(a):a, n));
}

function sub_1(a, b){
  var result;
  if (isSmallLong0(a) && isSmallLong0(b)) {
    result = a - b;
    if ($intern_18 < result && result < $intern_16) {
      return result;
    }
  }
  return createLongEmul(sub_0(isSmallLong0(a)?toBigLong(a):a, isSmallLong0(b)?toBigLong(b):b));
}

function toBigLong(longValue){
  var a0, a1, a3, value_0;
  value_0 = longValue;
  a3 = 0;
  if (value_0 < 0) {
    value_0 += $intern_16;
    a3 = $intern_13;
  }
  a1 = round_int(value_0 / $intern_15);
  a0 = round_int(value_0 - a1 * $intern_15);
  return create0(a0, a1, a3);
}

function toDouble_0(a){
  var d;
  if (isSmallLong0(a)) {
    d = a;
    return d == -0.?0:d;
  }
  return toDouble(a);
}

function toInt_0(a){
  if (isSmallLong0(a)) {
    return a | 0;
  }
  return toInt(a);
}

function toString_7(a){
  if (isSmallLong0(a)) {
    return '' + a;
  }
  return toString_6(a);
}

function xor_0(a, b){
  return createLongEmul(xor(isSmallLong0(a)?toBigLong(a):a, isSmallLong0(b)?toBigLong(b):b));
}

function init(){
  $wnd.setTimeout($entry(assertCompileTimeUserAgent));
  $onModuleLoad();
  $add_0(($clinit_RootPanel() , get_0()), new Dashboard);
}

function $exec(this$static, input_0){
  return this$static.exec(input_0);
}

function $replace(this$static, input_0, replacement){
  return input_0.replace(this$static, replacement);
}

function $test(this$static, input_0){
  return this$static.test(input_0);
}

function ImageResourcePrototype(url_0, width_0, height){
  this.left_0 = 0;
  this.top_0 = 0;
  this.height_0 = height;
  this.width_0 = width_0;
  this.url_0 = url_0;
}

defineClass(87, 1, {}, ImageResourcePrototype);
_.height_0 = 0;
_.left_0 = 0;
_.top_0 = 0;
_.width_0 = 0;
var Lcom_google_gwt_resources_client_impl_ImageResourcePrototype_2_classLit = createForClass('com.google.gwt.resources.client.impl', 'ImageResourcePrototype', 87);
function $append(this$static, styles){
  $append_4(this$static.sb, styles.css);
  return this$static;
}

function SafeStylesBuilder(){
  this.sb = new StringBuilder;
}

defineClass(353, 1, {}, SafeStylesBuilder);
var Lcom_google_gwt_safecss_shared_SafeStylesBuilder_2_classLit = createForClass('com.google.gwt.safecss.shared', 'SafeStylesBuilder', 353);
function SafeStylesString(css){
  verifySafeStylesConstraints(css);
  this.css = css;
}

defineClass(33, 1, {458:1, 33:1, 3:1}, SafeStylesString);
_.equals_0 = function equals_1(obj){
  if (!instanceOf(obj, 33)) {
    return false;
  }
  return $equals_1(this.css, castTo(obj, 458).css);
}
;
_.hashCode_1 = function hashCode_3(){
  return $hashCode_1(this.css);
}
;
var Lcom_google_gwt_safecss_shared_SafeStylesString_2_classLit = createForClass('com.google.gwt.safecss.shared', 'SafeStylesString', 33);
function verifySafeStylesConstraints(styles){
  if (styles == null) {
    throw toJs(new NullPointerException_0('css is null'));
  }
}

function OnlyToBeUsedInGeneratedCodeStringBlessedAsSafeHtml(html){
  if (html == null) {
    throw toJs(new NullPointerException_0('html is null'));
  }
  this.html = html;
}

defineClass(102, 1, $intern_19, OnlyToBeUsedInGeneratedCodeStringBlessedAsSafeHtml);
_.asString = function asString(){
  return this.html;
}
;
_.equals_0 = function equals_2(obj){
  if (!instanceOf(obj, 104)) {
    return false;
  }
  return $equals_1(this.html, castTo(obj, 104).asString());
}
;
_.hashCode_1 = function hashCode_4(){
  return $hashCode_1(this.html);
}
;
var Lcom_google_gwt_safehtml_shared_OnlyToBeUsedInGeneratedCodeStringBlessedAsSafeHtml_2_classLit = createForClass('com.google.gwt.safehtml.shared', 'OnlyToBeUsedInGeneratedCodeStringBlessedAsSafeHtml', 102);
function SafeHtmlBuilder(){
  this.sb = new StringBuilder;
}

defineClass(80, 1, {}, SafeHtmlBuilder);
var Lcom_google_gwt_safehtml_shared_SafeHtmlBuilder_2_classLit = createForClass('com.google.gwt.safehtml.shared', 'SafeHtmlBuilder', 80);
function SafeHtmlString(html){
  if (html == null) {
    throw toJs(new NullPointerException_0('html is null'));
  }
  this.html = html;
}

defineClass(65, 1, $intern_19, SafeHtmlString);
_.asString = function asString_0(){
  return this.html;
}
;
_.equals_0 = function equals_3(obj){
  if (!instanceOf(obj, 104)) {
    return false;
  }
  return $equals_1(this.html, castTo(obj, 104).asString());
}
;
_.hashCode_1 = function hashCode_5(){
  return $hashCode_1(this.html);
}
;
_.toString_0 = function toString_9(){
  return 'safe: "' + this.html + '"';
}
;
var Lcom_google_gwt_safehtml_shared_SafeHtmlString_2_classLit = createForClass('com.google.gwt.safehtml.shared', 'SafeHtmlString', 65);
function $clinit_SafeHtmlUtils(){
  $clinit_SafeHtmlUtils = emptyMethod;
  EMPTY_SAFE_HTML = new SafeHtmlString('');
  HTML_CHARS_RE = new RegExp('[&<>\'"]');
  AMP_RE = new RegExp('&', 'g');
  GT_RE = new RegExp('>', 'g');
  LT_RE = new RegExp('<', 'g');
  SQUOT_RE = new RegExp("'", 'g');
  QUOT_RE = new RegExp('"', 'g');
}

function htmlEscape(s){
  $clinit_SafeHtmlUtils();
  if (!$test(HTML_CHARS_RE, s)) {
    return s;
  }
  s.indexOf('&') != -1 && (s = $replace(AMP_RE, s, '&amp;'));
  s.indexOf('<') != -1 && (s = $replace(LT_RE, s, '&lt;'));
  s.indexOf('>') != -1 && (s = $replace(GT_RE, s, '&gt;'));
  s.indexOf('"') != -1 && (s = $replace(QUOT_RE, s, '&quot;'));
  s.indexOf("'") != -1 && (s = $replace(SQUOT_RE, s, '&#39;'));
  return s;
}

var AMP_RE, EMPTY_SAFE_HTML, GT_RE, HTML_CHARS_RE, LT_RE, QUOT_RE, SQUOT_RE;
function SafeUriString(uri_0){
  this.uri_0 = uri_0;
}

defineClass(66, 1, {457:1, 66:1}, SafeUriString);
_.equals_0 = function equals_4(obj){
  if (!instanceOf(obj, 66)) {
    return false;
  }
  return $equals_1(this.uri_0, castTo(obj, 457).uri_0);
}
;
_.hashCode_1 = function hashCode_6(){
  return $hashCode_1(this.uri_0);
}
;
_.toString_0 = function toString_10(){
  return 'safe: "' + this.uri_0 + '"';
}
;
var Lcom_google_gwt_safehtml_shared_SafeUriString_2_classLit = createForClass('com.google.gwt.safehtml.shared', 'SafeUriString', 66);
function $clinit_UriUtils(){
  $clinit_UriUtils = emptyMethod;
  new RegExp('%5B', 'g');
  new RegExp('%5D', 'g');
}

function $parse_1(object){
  var e;
  if ($equals_1('', (checkCriticalNotNull(object) , object))) {
    return null;
  }
  try {
    return $parse(($clinit_NumberFormat() , !cachedDecimalFormat && (cachedDecimalFormat = new NumberFormat_0($getDefaultNative())) , $clinit_NumberFormat() , cachedDecimalFormat), (checkCriticalNotNull(object) , object));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 24)) {
      e = $e0;
      throw toJs(new ParseException(e.detailMessage));
    }
     else 
      throw toJs($e0);
  }
}

function DoubleParser(){
}

defineClass(396, 1, {}, DoubleParser);
_.parse_0 = function parse_0(object){
  return $parse_1(object);
}
;
var INSTANCE_0;
var Lcom_google_gwt_text_client_DoubleParser_2_classLit = createForClass('com.google.gwt.text.client', 'DoubleParser', 396);
defineClass(452, 1, {});
var Lcom_google_gwt_text_shared_AbstractRenderer_2_classLit = createForClass('com.google.gwt.text.shared', 'AbstractRenderer', 452);
function $render_0(object){
  if (object == null) {
    return '';
  }
  return $format_1(($clinit_NumberFormat() , !cachedDecimalFormat && (cachedDecimalFormat = new NumberFormat_0($getDefaultNative())) , $clinit_NumberFormat() , cachedDecimalFormat), object);
}

function DoubleRenderer(){
}

defineClass(395, 452, {}, DoubleRenderer);
_.render_0 = function render_1(object){
  return $render_0(castToDouble(object));
}
;
var INSTANCE_1;
var Lcom_google_gwt_text_client_DoubleRenderer_2_classLit = createForClass('com.google.gwt.text.client', 'DoubleRenderer', 395);
function $parse_2(object){
  var e;
  if ($equals_1('', (checkCriticalNotNull(object) , object))) {
    return null;
  }
  try {
    return valueOf_3(round_int(rint($parse(($clinit_NumberFormat() , !cachedDecimalFormat && (cachedDecimalFormat = new NumberFormat_0($getDefaultNative())) , $clinit_NumberFormat() , cachedDecimalFormat), (checkCriticalNotNull(object) , object)))));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 24)) {
      e = $e0;
      throw toJs(new ParseException(e.detailMessage));
    }
     else 
      throw toJs($e0);
  }
}

function IntegerParser(){
}

defineClass(394, 1, {}, IntegerParser);
_.parse_0 = function parse_1(object){
  return $parse_2(object);
}
;
var INSTANCE_2;
var Lcom_google_gwt_text_client_IntegerParser_2_classLit = createForClass('com.google.gwt.text.client', 'IntegerParser', 394);
function $render_1(object){
  if (!object) {
    return '';
  }
  return $format_1(($clinit_NumberFormat() , !cachedDecimalFormat && (cachedDecimalFormat = new NumberFormat_0($getDefaultNative())) , $clinit_NumberFormat() , cachedDecimalFormat), object);
}

function IntegerRenderer(){
}

defineClass(393, 452, {}, IntegerRenderer);
_.render_0 = function render_2(object){
  return $render_1(castTo(object, 30));
}
;
var INSTANCE_3;
var Lcom_google_gwt_text_client_IntegerRenderer_2_classLit = createForClass('com.google.gwt.text.client', 'IntegerRenderer', 393);
function SimpleSafeHtmlRenderer(){
}

defineClass(156, 1, {}, SimpleSafeHtmlRenderer);
var instance_3;
var Lcom_google_gwt_text_shared_SimpleSafeHtmlRenderer_2_classLit = createForClass('com.google.gwt.text.shared', 'SimpleSafeHtmlRenderer', 156);
function PassthroughParser(){
}

defineClass(328, 1, {}, PassthroughParser);
_.parse_0 = function parse_2(object){
  return checkCriticalNotNull(object) , object;
}
;
var INSTANCE_4;
var Lcom_google_gwt_text_shared_testing_PassthroughParser_2_classLit = createForClass('com.google.gwt.text.shared.testing', 'PassthroughParser', 328);
function PassthroughRenderer(){
}

defineClass(327, 452, {}, PassthroughRenderer);
_.render_0 = function render_3(object){
  return throwClassCastExceptionUnlessNull(object);
}
;
var INSTANCE_5;
var Lcom_google_gwt_text_shared_testing_PassthroughRenderer_2_classLit = createForClass('com.google.gwt.text.shared.testing', 'PassthroughRenderer', 327);
function $addStyleName(this$static, style){
  setStyleName(($clinit_DOM() , this$static.element), style, true);
}

function $getElement(this$static){
  return $clinit_DOM() , this$static.element;
}

function $replaceNode(node, newNode){
  var p = node.parentNode;
  if (!p) {
    return;
  }
  p.insertBefore(newNode, node);
  p.removeChild(node);
}

function $setElement(this$static, elem){
  $setElement_0(this$static, ($clinit_DOM() , elem));
}

function $setElement_0(this$static, elem){
  this$static.element = elem;
}

function $setStyleName(this$static, style){
  $setClassName(($clinit_DOM() , this$static.element), style);
}

function $setStyleName_0(this$static, style, add_0){
  setStyleName(($clinit_DOM() , this$static.element), style, add_0);
}

function $setVisible(this$static, visible){
  setVisible(($clinit_DOM() , this$static.element), visible);
}

function $setWidth_0(this$static, width_0){
  ($clinit_DOM() , this$static.element).style['width'] = width_0;
}

function $sinkBitlessEvent(this$static, eventTypeName){
  sinkBitlessEvent(($clinit_DOM() , this$static.element), eventTypeName);
}

function getStylePrimaryName(elem){
  var fullClassName, spaceIdx;
  fullClassName = elem.className || '';
  spaceIdx = $indexOf_0(fullClassName, String.fromCharCode(32));
  if (spaceIdx >= 0) {
    return checkCriticalStringBounds(0, spaceIdx, fullClassName.length) , fullClassName.substr(0, spaceIdx);
  }
  return fullClassName;
}

function setStyleName(elem, style, add_0){
  if (!elem) {
    throw toJs(new RuntimeException_0('Null widget handle. If you are creating a composite, ensure that initWidget() has been called.'));
  }
  style = $trim(style);
  if (style.length == 0) {
    throw toJs(new IllegalArgumentException_0('Style names cannot be empty'));
  }
  add_0?$addClassName(elem, style):$removeClassName(elem, style);
}

function setVisible(elem, visible){
  elem.style.display = visible?'':'none';
  visible?elem.removeAttribute('aria-hidden'):elem.setAttribute('aria-hidden', 'true');
}

defineClass(9, 1, {13:1, 9:1});
_.resolvePotentialElement = function resolvePotentialElement(){
  throw toJs(new UnsupportedOperationException);
}
;
_.toString_0 = function toString_11(){
  if (!this.element) {
    return '(null handle)';
  }
  return $getString(($clinit_DOM() , this.element));
}
;
var Lcom_google_gwt_user_client_ui_UIObject_2_classLit = createForClass('com.google.gwt.user.client.ui', 'UIObject', 9);
function $addDomHandler(this$static, handler, type_0){
  var typeInt;
  typeInt = getTypeInt(type_0.name_0);
  typeInt == -1?$sinkBitlessEvent(this$static, type_0.name_0):this$static.eventsToSink == -1?sinkEvents(($clinit_DOM() , this$static.element), typeInt | (this$static.element.__eventBits || 0)):(this$static.eventsToSink |= typeInt);
  return $addHandler(!this$static.handlerManager?(this$static.handlerManager = new HandlerManager(this$static)):this$static.handlerManager, type_0, handler);
}

function $addHandler_0(this$static, handler, type_0){
  return $addHandler(!this$static.handlerManager?(this$static.handlerManager = new HandlerManager(this$static)):this$static.handlerManager, type_0, handler);
}

function $fireEvent_0(this$static, event_0){
  !!this$static.handlerManager && $fireEvent(this$static.handlerManager, event_0);
}

function $onAttach(this$static){
  var bitsToAdd;
  if (this$static.isAttached()) {
    throw toJs(new IllegalStateException_0("Should only call onAttach when the widget is detached from the browser's document"));
  }
  this$static.attached = true;
  $clinit_DOM();
  setEventListener(this$static.element, this$static);
  bitsToAdd = this$static.eventsToSink;
  this$static.eventsToSink = -1;
  bitsToAdd > 0 && (this$static.eventsToSink == -1?sinkEvents(this$static.element, bitsToAdd | (this$static.element.__eventBits || 0)):(this$static.eventsToSink |= bitsToAdd));
  this$static.doAttachChildren();
  this$static.onLoad();
}

function $onBrowserEvent_1(this$static, event_0){
  var related;
  switch ($clinit_DOM() , $eventGetTypeInt(($clinit_DOMImpl() , event_0).type)) {
    case 16:
    case 32:
      related = event_0.relatedTarget;
      if (!!related && $isOrHasChild(this$static.element, related)) {
        return;
      }

  }
  fireNativeEvent(event_0, this$static, this$static.element);
}

function $removeFromParent(this$static){
  if (!this$static.parent_0) {
    $clinit_RootPanel();
    $contains_0(widgetsToDetach, this$static) && detachNow(this$static);
  }
   else if (instanceOf(this$static.parent_0, 39)) {
    castTo(this$static.parent_0, 39).remove(this$static);
  }
   else if (this$static.parent_0) {
    throw toJs(new IllegalStateException_0("This widget's parent does not implement HasWidgets"));
  }
}

function $replaceElement(this$static, elem){
  this$static.attached && ($clinit_DOM() , this$static.element.__listener = null , undefined);
  !!this$static.element && $replaceNode(this$static.element, elem);
  this$static.element = elem;
  this$static.attached && ($clinit_DOM() , setEventListener(this$static.element, this$static));
}

function $setParent(this$static, parent_0){
  var oldParent;
  oldParent = this$static.parent_0;
  if (!parent_0) {
    try {
      !!oldParent && oldParent.isAttached() && this$static.onDetach();
    }
     finally {
      this$static.parent_0 = null;
    }
  }
   else {
    if (oldParent) {
      throw toJs(new IllegalStateException_0('Cannot set a new parent without first clearing the old parent'));
    }
    this$static.parent_0 = parent_0;
    parent_0.isAttached() && this$static.onAttach();
  }
}

function $sinkEvents(this$static, eventBitsToAdd){
  this$static.eventsToSink == -1?sinkEvents(($clinit_DOM() , this$static.element), eventBitsToAdd | (this$static.element.__eventBits || 0)):(this$static.eventsToSink |= eventBitsToAdd);
}

defineClass(8, 9, $intern_20);
_.doAttachChildren = function doAttachChildren(){
}
;
_.doDetachChildren = function doDetachChildren(){
}
;
_.fireEvent = function fireEvent_0(event_0){
  $fireEvent_0(this, event_0);
}
;
_.isAttached = function isAttached(){
  return this.attached;
}
;
_.onAttach = function onAttach(){
  $onAttach(this);
}
;
_.onBrowserEvent_0 = function onBrowserEvent_1(event_0){
  $onBrowserEvent_1(this, event_0);
}
;
_.onDetach = function onDetach(){
  if (!this.isAttached()) {
    throw toJs(new IllegalStateException_0("Should only call onDetach when the widget is attached to the browser's document"));
  }
  try {
    this.onUnload();
  }
   finally {
    try {
      this.doDetachChildren();
    }
     finally {
      $clinit_DOM();
      this.element.__listener = null;
      this.attached = false;
    }
  }
}
;
_.onLoad = function onLoad(){
}
;
_.onUnload = function onUnload(){
}
;
_.setParent = function setParent(parent_0){
  $setParent(this, parent_0);
}
;
_.attached = false;
_.eventsToSink = 0;
var Lcom_google_gwt_user_client_ui_Widget_2_classLit = createForClass('com.google.gwt.user.client.ui', 'Widget', 8);
function $checkInit(this$static){
  if (!this$static.widget) {
    throw toJs(new IllegalStateException_0('initWidget() is not called yet'));
  }
}

function $initWidget(this$static, widget){
  var elem;
  if (this$static.widget) {
    throw toJs(new IllegalStateException_0('Composite.initWidget() may only be called once.'));
  }
  instanceOf(widget, 58) && castTo(widget, 58);
  $removeFromParent(widget);
  elem = ($clinit_DOM() , widget.element);
  $setElement_0(this$static, elem);
  ($clinit_PotentialElement() , isPotential(elem)) && $setResolver(elem, this$static);
  this$static.widget = widget;
  $setParent(widget, this$static);
}

function $isAttached(this$static){
  if (this$static.widget) {
    return this$static.widget.isAttached();
  }
  return false;
}

defineClass(433, 8, $intern_21);
_.isAttached = function isAttached_0(){
  return $isAttached(this);
}
;
_.onAttach = function onAttach_0(){
  $checkInit(this);
  if (this.eventsToSink != -1) {
    $sinkEvents(this.widget, this.eventsToSink);
    this.eventsToSink = -1;
  }
  this.widget.onAttach();
  $clinit_DOM();
  this.element.__listener = this;
  this.doAttachChildren();
}
;
_.onBrowserEvent_0 = function onBrowserEvent_2(event_0){
  $onBrowserEvent_1(this, event_0);
  this.widget.onBrowserEvent_0(event_0);
}
;
_.onDetach = function onDetach_0(){
  try {
    this.onUnload();
    this.doDetachChildren();
  }
   finally {
    this.widget.onDetach();
  }
}
;
_.resolvePotentialElement = function resolvePotentialElement_0(){
  $setElement(this, this.widget.resolvePotentialElement());
  return $clinit_DOM() , this.element;
}
;
var Lcom_google_gwt_user_client_ui_Composite_2_classLit = createForClass('com.google.gwt.user.client.ui', 'Composite', 433);
function $addCellPreviewHandler(this$static, handler){
  return $addCellPreviewHandler_0(this$static.presenter, handler);
}

function $cellConsumesEventType(cell, eventType){
  var consumedEvents;
  consumedEvents = cell.consumedEvents;
  return !!consumedEvents && consumedEvents.coll.contains_0(eventType);
}

function $checkRowBounds(this$static, row){
  if (!(row >= 0 && row < $getVisibleItemCount(this$static.presenter))) {
    throw toJs(new IndexOutOfBoundsException_0('Row index: ' + row + ', Row size: ' + $getRowCount(this$static.presenter)));
  }
}

function $setFocusable(this$static, elem, focusable){
  var focusImpl;
  if (focusable) {
    focusImpl = ($clinit_FocusImpl() , $clinit_FocusImpl() , implWidget);
    $setTabIndex(elem, this$static.tabIndex_0);
    this$static.accessKey_0 != 0 && focusImpl.setAccessKey(elem, this$static.accessKey_0);
  }
   else {
    elem.tabIndex = -1;
    elem.removeAttribute('tabIndex');
    elem.removeAttribute('accessKey');
  }
}

function $setKeyboardSelectionHandler(this$static, keyboardSelectionReg){
  if (this$static.keyboardSelectionReg) {
    $removeHandler(this$static.keyboardSelectionReg.real);
    this$static.keyboardSelectionReg = null;
  }
  this$static.keyboardSelectionReg = $addCellPreviewHandler_0(this$static.presenter, keyboardSelectionReg);
}

function $setRowCount(this$static, size_0){
  $setRowCount_0(this$static.presenter, size_0, true);
}

function $setRowData(this$static, values){
  $setRowCount(this$static, values.size_1());
  $setVisibleRange(this$static, new Range_0(0, values.size_1()));
  $setRowData_0(this$static.presenter, values);
}

function $setVisibleRange(this$static, range){
  $setVisibleRange_0(this$static.presenter, range, false);
}

function $showOrHide(element, show){
  if (!element) {
    return;
  }
  show?(element.style['display'] = '' , undefined):(element.style['display'] = ($clinit_Style$Display() , 'none') , undefined);
}

function AbstractHasData(widget, pageSize){
  var eventTypes;
  $initWidget(this, widget);
  this.presenter = new HasDataPresenter(new AbstractHasData$View(this), pageSize);
  eventTypes = new HashSet;
  $putStringValue(eventTypes.map_0, 'focus', eventTypes);
  $putStringValue(eventTypes.map_0, 'blur', eventTypes);
  $putStringValue(eventTypes.map_0, 'keydown', eventTypes);
  $putStringValue(eventTypes.map_0, 'keyup', eventTypes);
  $putStringValue(eventTypes.map_0, 'click', eventTypes);
  $putStringValue(eventTypes.map_0, 'mousedown', eventTypes);
  $sinkEvents_0((!impl_0 && (impl_0 = new CellBasedWidgetImplStandardBase) , impl_0), this, eventTypes);
  $addCellPreviewHandler(this, new DefaultSelectionEventManager);
  $setKeyboardSelectionHandler(this, new AbstractHasData$DefaultKeyboardSelectionHandler(this));
}

defineClass(137, 433, $intern_21);
_.onBrowserEvent_0 = function onBrowserEvent_3(event_0){
  var eventTarget, eventType, target;
  !impl_0 && (impl_0 = new CellBasedWidgetImplStandardBase);
  if (this.isRefreshing) {
    return;
  }
  eventTarget = $eventGetTarget(($clinit_DOMImpl() , event_0));
  if (!is_0(eventTarget)) {
    return;
  }
  target = eventTarget;
  if (!$isOrHasChild(($clinit_DOM() , this.element), eventTarget)) {
    return;
  }
  $onBrowserEvent_1(this, event_0);
  this.widget.onBrowserEvent_0(event_0);
  eventType = event_0.type;
  if ($equals_1('focus', eventType)) {
    this.isFocused = true;
    $onFocus(this);
  }
   else if ($equals_1('blur', eventType)) {
    this.isFocused = false;
    $onBlur(this);
  }
   else 
    $equals_1('keydown', eventType)?(this.isFocused = true):$equals_1('mousedown', eventType) && $isFocusable((!impl_0 && (impl_0 = new CellBasedWidgetImplStandardBase) , impl_0), target) && (this.isFocused = true);
  $onBrowserEvent2(this, event_0);
}
;
_.onUnload = function onUnload_0(){
  this.isFocused = false;
}
;
_.accessKey_0 = 0;
_.isFocused = false;
_.isRefreshing = false;
_.tabIndex_0 = 0;
var Lcom_google_gwt_user_cellview_client_AbstractHasData_2_classLit = createForClass('com.google.gwt.user.cellview.client', 'AbstractHasData', 137);
function $addColumn(this$static, col, headerString){
  $insertColumn(this$static, this$static.columns.array.length, col, new TextHeader(headerString));
}

function $buildRowValues(this$static, values, start_0, isRebuildingAllRows){
  var end, i, length_0, tableSectionBuilder, value_0;
  length_0 = values.size_1();
  end = start_0 + length_0;
  $start(this$static.tableBuilder, isRebuildingAllRows);
  for (i = start_0; i < end; i++) {
    value_0 = values.get_1(i - start_0);
    $buildRow(this$static.tableBuilder, value_0, i);
  }
  $coalesceCellProperties(this$static);
  tableSectionBuilder = $finish(this$static.tableBuilder);
  return tableSectionToSafeHtml(tableSectionBuilder);
}

function $checkColumnBounds(this$static, col){
  if (col < 0 || col >= this$static.columns.array.length) {
    throw toJs(new IndexOutOfBoundsException_0('Column index is out of bounds: ' + col));
  }
}

function $coalesceCellProperties(this$static){
  var column, column$iterator, consumedEvents, entry, outerIter;
  this$static.handlesSelection = false;
  this$static.isInteractive = false;
  for (column$iterator = (outerIter = new AbstractHashMap$EntrySetIterator((new AbstractHashMap$EntrySet((new AbstractMap$2(this$static.tableBuilder.idToCellMap)).this$01)).this$01) , new AbstractMap$2$1(outerIter)); column$iterator.val$outerIter2.hasNext;) {
    column = (entry = $next_3(column$iterator.val$outerIter2) , castTo(entry.getValue_0(), 34));
    column.getCell();
    consumedEvents = column.getCell().consumedEvents;
    !!consumedEvents && consumedEvents.coll.size_1() > 0 && (this$static.isInteractive = true);
  }
}

function $createHeaders(this$static, isFooter){
  var section;
  section = isFooter?$buildFooter(this$static.footerBuilder):$buildHeader(this$static.headerBuilder);
  if (section) {
    $replaceAllRows(this$static, isFooter?this$static.tfoot:this$static.thead, tableSectionToSafeHtml(section));
    setVisible(isFooter?this$static.tfoot:this$static.thead, true);
  }
   else {
    setVisible(isFooter?this$static.tfoot:this$static.thead, false);
  }
}

function $fireEventToCell(this$static, event_0, eventType, parentElem, rowValue, context, column){
  var cell, cellValue, col, consumedEvents, fieldUpdater, index_0, valueUpdater, index_1, valueUpdater_0;
  cell = column.getCell();
  consumedEvents = cell.consumedEvents;
  if (!(!!consumedEvents && consumedEvents.coll.contains_0(eventType))) {
    return;
  }
  cellValue = column.getValue(rowValue);
  if (instanceOf(column, 18)) {
    col = castTo(column, 18);
    index_1 = context.index_0;
    valueUpdater_0 = !col.fieldUpdater?null:new Column$1(col, index_1, rowValue);
    col.cell.onBrowserEvent(context, parentElem, col.getValue(rowValue), event_0, valueUpdater_0);
  }
   else {
    fieldUpdater = column.getFieldUpdater();
    index_0 = context.index_0;
    valueUpdater = !fieldUpdater?null:new AbstractCellTable$3(fieldUpdater, index_0, rowValue);
    cell.onBrowserEvent(context, parentElem, cellValue, event_0, valueUpdater);
  }
  this$static.cellIsEditing = false;
}

function $getColumn(this$static, col){
  $checkColumnBounds(this$static, col);
  return castTo($get_2(this$static.columns, col), 18);
}

function $getFooter(this$static, index_0){
  return castTo($get_2(this$static.footers, index_0), 78);
}

function $getHeader(this$static, index_0){
  return castTo($get_2(this$static.headers, index_0), 78);
}

function $getKeyboardSelectedElement(td){
  var firstChild;
  if (!td) {
    return null;
  }
  if ($getCellId(td) != null) {
    return td;
  }
  firstChild = $getFirstChildElement_0(($clinit_DOMImpl() , td));
  if (!!firstChild && td.childNodes.length == 1 && $equalsIgnoreCase('div', firstChild.tagName)) {
    return firstChild;
  }
  return td;
}

function $getKeyboardSelectedTableCellElement(this$static){
  var cellCount, colIndex, column, rowIndex, tr;
  colIndex = this$static.keyboardSelectedColumn;
  if (colIndex < 0) {
    return null;
  }
  rowIndex = $getKeyboardSelectedRow(this$static.presenter);
  if (rowIndex < 0 || rowIndex >= this$static.tbody.rows.length) {
    return null;
  }
  tr = $getSubRowElement(this$static, rowIndex + $getVisibleRange(this$static.presenter).start_0, this$static.keyboardSelectedSubrow);
  if (tr) {
    cellCount = tr.cells.length;
    if (cellCount > 0) {
      column = $wnd.Math.min(colIndex, cellCount - 1);
      return tr.cells[column];
    }
  }
  return null;
}

function $getSubRowElement(this$static, absRow, subrow){
  var curRow, domIndex, frameEnd, frameStart, offset, relRow, rowCount, rowValueIndex, rows_0, subrowIndex, subrowValueIndex;
  relRow = absRow - $getVisibleRange(this$static.presenter).start_0;
  $checkRowBounds(this$static, relRow);
  rows_0 = this$static.tbody.rows;
  rowCount = rows_0.length;
  if (rowCount == 0) {
    return null;
  }
  frameStart = 0;
  frameEnd = rowCount - 1;
  domIndex = $wnd.Math.min(relRow, frameEnd);
  while (domIndex >= frameStart && domIndex <= frameEnd) {
    curRow = rows_0[domIndex];
    rowValueIndex = $getRowValueIndex(this$static.tableBuilder, curRow);
    if (rowValueIndex == absRow) {
      subrowValueIndex = $getSubrowValueIndex(curRow);
      if (subrow != subrowValueIndex) {
        offset = subrow - subrowValueIndex;
        subrowIndex = domIndex + offset;
        if (subrowIndex >= rows_0.length) {
          return null;
        }
        curRow = rows_0[subrowIndex];
        if ($getRowValueIndex(this$static.tableBuilder, curRow) != absRow) {
          return null;
        }
      }
      return curRow;
    }
     else 
      rowValueIndex > absRow?(frameEnd = domIndex - 1):(frameStart = domIndex + 1);
    domIndex = (frameStart + frameEnd) / 2 | 0;
  }
  return null;
}

function $insertColumn(this$static, beforeIndex, col, header){
  var cellEvents, consumedEvents, consumedEvents0, consumedEvents1, headerEvents;
  beforeIndex != this$static.columns.array.length && $checkColumnBounds(this$static, beforeIndex);
  $add_5(this$static.headers, beforeIndex, header);
  $add_5(this$static.footers, beforeIndex, null);
  $add_5(this$static.columns, beforeIndex, col);
  beforeIndex <= this$static.keyboardSelectedColumn && (this$static.keyboardSelectedColumn = $wnd.Math.min(this$static.keyboardSelectedColumn + 1, this$static.columns.array.length - 1));
  consumedEvents0 = col.cell.consumedEvents;
  !!consumedEvents0 && consumedEvents0.coll.size_1() > 0 && (this$static.keyboardSelectedColumn >= this$static.columns.array.length || (consumedEvents1 = castTo($get_2(this$static.columns, this$static.keyboardSelectedColumn), 34).getCell().consumedEvents , !(!!consumedEvents1 && consumedEvents1.coll.size_1() > 0))) && (this$static.keyboardSelectedColumn = beforeIndex);
  consumedEvents = new HashSet;
  cellEvents = col.cell.consumedEvents;
  !!cellEvents && $addAll(consumedEvents, cellEvents);
  headerEvents = header.cell.consumedEvents;
  !!headerEvents && $addAll(consumedEvents, headerEvents);
  $sinkEvents_0((!impl_0 && (impl_0 = new CellBasedWidgetImplStandardBase) , impl_0), this$static, consumedEvents);
  this$static.headersDirty = true;
  this$static.columnWidthsDirty = true;
  $ensurePendingState(this$static.presenter).redrawRequired = true;
}

function $onBlur(this$static){
  var td, tr;
  td = $getKeyboardSelectedTableCellElement(this$static);
  if (td) {
    tr = $getParentElement_0(($clinit_DOMImpl() , td));
    $removeClassName(td, 'GBG2FFLDID');
    $setRowStyleName(tr, 'GBG2FFLDJD', 'GBG2FFLDKD', false);
  }
}

function $onBrowserEvent2(this$static, event_0){
  var absRow, cellParent, clientX, clientY, col, column, columnParent, context, cur, eventTarget, eventType, footerColumnParent, footerParent, header, headerColumnParent, headerIndex, headerParent, isHeader, isSelect, isSelectionHandled, lastArg, maybeTableCell, previewEvent, relRow, rowBottom, rowHeight, rowLeft, rowRight, rowTop, rowWidth, shouldSortColumn, subrow, tagName, target, targetTableCell, targetTableRow, targetTableSection, tbody, tfoot, thead, unhover, value_0;
  eventTarget = $eventGetTarget(($clinit_DOMImpl() , event_0));
  if (!is_0(eventTarget)) {
    return;
  }
  target = $eventGetTarget(event_0);
  tbody = this$static.tbody;
  tfoot = this$static.tfoot;
  thead = this$static.thead;
  targetTableSection = null;
  targetTableCell = null;
  cellParent = null;
  headerParent = null;
  headerColumnParent = null;
  footerParent = null;
  footerColumnParent = null;
  maybeTableCell = null;
  cur = target;
  $equalsIgnoreCase('td', cur.tagName) && $getCellId($getFirstChildElement_0(cur)) != null && (cur = $getFirstChildElement_0(cur));
  while (!!cur && !targetTableSection) {
    if (cur == tbody || cur == tfoot || cur == thead) {
      targetTableSection = cur;
      if (maybeTableCell) {
        targetTableCell = maybeTableCell;
        break;
      }
    }
    tagName = cur.tagName;
    ($equalsIgnoreCase('td', tagName) || $equalsIgnoreCase('th', tagName)) && (maybeTableCell = cur);
    !cellParent && $getCellId(cur) != null && (cellParent = cur);
    !headerParent && $getElementAttribute(cur, '__gwt_header') != null && (headerParent = cur);
    !footerParent && $getElementAttribute(cur, '__gwt_header') != null && (footerParent = cur);
    !headerColumnParent && $getElementAttribute(cur, '__gwt_column') != null && (headerColumnParent = cur);
    !footerColumnParent && $getElementAttribute(cur, '__gwt_column') != null && (footerColumnParent = cur);
    cur = $getParentElement_0(cur);
  }
  if (!targetTableCell) {
    return;
  }
  this$static.legacyRenderRowValues && (cellParent = $getFirstChildElement_0(targetTableCell));
  targetTableRow = $getParentElement_0(targetTableCell);
  eventType = event_0.type;
  isSelect = $equals_1('click', eventType) || $equals_1('keydown', eventType) && (event_0.keyCode | 0) == 13;
  col = targetTableCell.cellIndex;
  if (targetTableSection == thead || targetTableSection == tfoot) {
    isHeader = targetTableSection == thead;
    headerParent = isHeader?headerParent:footerParent;
    columnParent = isHeader?headerColumnParent:footerColumnParent;
    shouldSortColumn = true;
    if (headerParent) {
      header = isHeader?$getHeader_0(this$static.headerBuilder, headerParent):$getHeader_0(this$static.footerBuilder, footerParent);
      if (header) {
        headerIndex = isHeader?__parseAndValidateInt(targetTableRow.getAttribute('__gwt_header_row') || ''):__parseAndValidateInt(targetTableRow.getAttribute('__gwt_header_row') || '');
        context = new Cell$Context(headerIndex, (lastArg = col , lastArg));
        $cellConsumesEventType(header.cell, eventType) && $onBrowserEvent(header.cell, context, headerParent, header.text_0, event_0, header.updater);
        isSelect && (shouldSortColumn = true);
      }
    }
    isSelect && shouldSortColumn && !!columnParent && (isHeader?$getColumn_1(this$static.headerBuilder, columnParent):$getColumn_1(this$static.footerBuilder, columnParent));
  }
   else if (targetTableSection == tbody) {
    absRow = $getRowValueIndex(this$static.tableBuilder, targetTableRow);
    relRow = absRow - $getVisibleRange(this$static.presenter).start_0;
    subrow = $getSubrowValueIndex(targetTableRow);
    if (!this$static.skipRowHoverCheck) {
      if ($equals_1('mouseover', eventType)) {
        !!this$static.hoveringRow && $isOrHasChild(this$static.tbody, this$static.hoveringRow) && $setRowHover(this$static, this$static.hoveringRow, false);
        this$static.hoveringRow = targetTableRow;
        $setRowHover(this$static, this$static.hoveringRow, true);
      }
       else if ($equals_1('mouseout', eventType) && !!this$static.hoveringRow) {
        unhover = true;
        if (!this$static.skipRowHoverFloatElementCheck) {
          clientX = toInt32(event_0.clientX || 0) + $getScrollLeft_2($doc);
          clientY = toInt32(event_0.clientY || 0) + $getScrollTop_0($doc);
          rowLeft = $getAbsoluteLeft(this$static.hoveringRow);
          rowTop = $getAbsoluteTop(this$static.hoveringRow);
          rowWidth = (this$static.hoveringRow.offsetWidth || 0) | 0;
          rowHeight = (this$static.hoveringRow.offsetHeight || 0) | 0;
          rowBottom = rowTop + rowHeight;
          rowRight = rowLeft + rowWidth;
          unhover = clientX < rowLeft || clientX > rowRight || clientY < rowTop || clientY > rowBottom;
        }
        if (unhover) {
          $setRowHover(this$static, this$static.hoveringRow, false);
          this$static.hoveringRow = null;
        }
      }
    }
    if (!(relRow >= 0 && relRow < $getCurrentState(this$static.presenter).rowData.array.length)) {
      return;
    }
    isSelectionHandled = this$static.handlesSelection;
    value_0 = ($checkRowBounds(this$static, relRow) , $getVisibleItem(this$static.presenter, relRow));
    context = new Cell$Context_0(absRow, col, subrow);
    previewEvent = fire_2(this$static, event_0, context, this$static.cellIsEditing, isSelectionHandled);
    if (!!cellParent && !previewEvent.isCanceled) {
      this$static.legacyRenderRowValues?(column = castTo($get_2(this$static.columns, col), 34)):(column = $getColumn_0(this$static.tableBuilder, cellParent));
      !!column && $fireEventToCell(this$static, event_0, eventType, cellParent, value_0, context, column);
    }
  }
}

function $onFocus(this$static){
  var td, tr;
  td = $getKeyboardSelectedTableCellElement(this$static);
  if (td) {
    tr = $getParentElement_0(($clinit_DOMImpl() , td));
    $addClassName(td, 'GBG2FFLDID');
    $setRowStyleName(tr, 'GBG2FFLDJD', 'GBG2FFLDKD', true);
  }
}

function $refreshColumnWidths(this$static){
  var columnCount, i, width_0;
  columnCount = $wnd.Math.max(this$static.columns.array.length, 0);
  for (i = 0; i < columnCount; i++) {
    $doSetColumnWidth(this$static, i, (width_0 = null , this$static.columns.array.length > i && (width_0 = castToString($get_1(this$static.columnWidths, $get_2(this$static.columns, i)))) , width_0 == null && (width_0 = castToString($get_1(this$static.columnWidthsByIndex, valueOf_3(i)))) , width_0));
  }
}

function $refreshHeadersAndColumnsImpl(this$static){
  var wereHeadersDirty;
  if (this$static.columnWidthsDirty) {
    this$static.columnWidthsDirty = false;
    $refreshColumnWidths_0(this$static);
  }
  wereHeadersDirty = this$static.headersDirty;
  this$static.headersDirty = false;
  (wereHeadersDirty || !this$static.headerRefreshDisabled) && $createHeaders(this$static, false);
  (wereHeadersDirty || !this$static.footerRefreshDisabled) && $createHeaders(this$static, true);
}

function $replaceAllChildren(this$static, values, html){
  $refreshHeadersAndColumnsImpl(this$static);
  (!html || !this$static.legacyRenderRowValues) && (html = $buildRowValues(this$static, values, $getVisibleRange(this$static.presenter).start_0, true));
  $replaceAllRows(this$static, this$static.tbody, (!impl_0 && (impl_0 = new CellBasedWidgetImplStandardBase) , html));
}

function $replaceChildren(this$static, values, start_0, html){
  $refreshHeadersAndColumnsImpl(this$static);
  (!html || !this$static.legacyRenderRowValues) && (html = $buildRowValues(this$static, values, $getVisibleRange(this$static.presenter).start_0 + start_0, false));
  $replaceChildren_0(TABLE_IMPL, this$static, this$static.tbody, (!impl_0 && (impl_0 = new CellBasedWidgetImplStandardBase) , html), start_0, values.size_0);
}

function $resetFocusOnCell(this$static){
  var col, column, elem, row, value_0;
  elem = $getKeyboardSelectedElement($getKeyboardSelectedTableCellElement(this$static));
  if (!elem) {
    return false;
  }
  row = $getKeyboardSelectedRow(this$static.presenter);
  col = this$static.keyboardSelectedColumn;
  value_0 = ($checkRowBounds(this$static, row) , $getVisibleItem(this$static.presenter, row));
  new Cell$Context(row + $getVisibleRange(this$static.presenter).start_0, col);
  column = $getColumn_0(this$static.tableBuilder, elem);
  if (!column) {
    return false;
  }
  column.getValue(value_0);
  column.getCell();
  return false;
}

function $setKeyboardSelected(this$static, index_0, selected, stealFocus){
  var cells_0, focusable, i, isKeyboardSelected, keyboardColumn, subrow, td, tr, updatedSelection;
  if (!(index_0 >= 0 && index_0 < $getCurrentState(this$static.presenter).rowData.array.length)) {
    return;
  }
  subrow = this$static.lastKeyboardSelectedSubrow;
  if (selected) {
    subrow = this$static.keyboardSelectedSubrow;
    this$static.lastKeyboardSelectedSubrow = this$static.keyboardSelectedSubrow;
  }
  tr = $getSubRowElement(this$static, index_0 + $getVisibleRange(this$static.presenter).start_0, subrow);
  if (!tr) {
    return;
  }
  updatedSelection = !selected || this$static.isFocused || stealFocus;
  $setRowStyleName(tr, 'GBG2FFLDJD', 'GBG2FFLDKD', selected);
  cells_0 = tr.cells;
  keyboardColumn = $wnd.Math.min(this$static.keyboardSelectedColumn, cells_0.length - 1);
  for (i = 0; i < cells_0.length; i++) {
    td = cells_0[i];
    isKeyboardSelected = i == keyboardColumn;
    setStyleName(td, 'GBG2FFLDID', updatedSelection && selected && isKeyboardSelected);
    focusable = $getKeyboardSelectedElement(td);
    $setFocusable(this$static, focusable, selected && isKeyboardSelected);
    selected && stealFocus && !this$static.cellIsEditing && isKeyboardSelected && (!impl_0 && (impl_0 = new CellBasedWidgetImplStandardBase) , $resetFocus_0(new AbstractCellTable$2(focusable)));
  }
}

function $setKeyboardSelectedColumn(this$static, column, stealFocus){
  this$static.keyboardSelectedColumn = column;
  $setKeyboardSelectedRow(this$static, $getKeyboardSelectedRow(this$static.presenter), this$static.keyboardSelectedSubrow, stealFocus);
}

function $setKeyboardSelectedRow(this$static, row, subrow, stealFocus){
  this$static.keyboardSelectedSubrow = subrow;
  $setKeyboardSelectedRow_2(this$static.presenter, row, stealFocus, true);
}

function $setKeyboardSelectedRow_0(this$static, row, stealFocus){
  this$static.keyboardSelectedSubrow = 0;
  $setKeyboardSelectedRow_2(this$static.presenter, row, stealFocus, true);
}

function $setRowHover(this$static, tr, isHovering){
  this$static.skipRowHoverStyleUpdate || $setRowStyleName(tr, 'GBG2FFLDGD', 'GBG2FFLDHD', isHovering);
}

function $setRowStyleName(tr, rowStyle, cellStyle, add_0){
  var cells_0, i;
  setStyleName(tr, rowStyle, add_0);
  cells_0 = tr.cells;
  for (i = 0; i < cells_0.length; i++) {
    setStyleName(cells_0[i], cellStyle, add_0);
  }
}

function AbstractCellTable(elem, pageSize){
  var eventTypes;
  AbstractHasData.call(this, new AbstractHasData$1(elem), pageSize);
  this.columns = new ArrayList;
  this.columnWidths = new HashMap;
  this.columnWidthsByIndex = new HashMap;
  this.footers = new ArrayList;
  this.headers = new ArrayList;
  this.keyboardSelectedColumn = 0;
  this.keyboardSelectedSubrow = 0;
  this.lastKeyboardSelectedSubrow = 0;
  this.legacyRenderRowValues = true;
  this.sortList = new ColumnSortList;
  !TABLE_IMPL && (TABLE_IMPL = new AbstractCellTable$Impl);
  !template && (template = new AbstractCellTable_TemplateImpl);
  ($clinit_DOM() , this.element).className = 'GBG2FFLDGE';
  eventTypes = new HashSet;
  $putStringValue(eventTypes.map_0, 'mouseover', eventTypes);
  $putStringValue(eventTypes.map_0, 'mouseout', eventTypes);
  $sinkEvents_0((!impl_0 && (impl_0 = new CellBasedWidgetImplStandardBase) , impl_0), this, eventTypes);
  this.tableBuilder = new DefaultCellTableBuilder(this);
  this.headerBuilder = new DefaultHeaderOrFooterBuilder(this, false);
  this.footerBuilder = new DefaultHeaderOrFooterBuilder(this, true);
  $setKeyboardSelectionHandler(this, new AbstractCellTable$CellTableKeyboardSelectionHandler(this));
}

function tableSectionToSafeHtml(section){
  var htmlSection, rawHtml;
  if (!section) {
    throw toJs(new IllegalArgumentException_0('Only HtmlTableSectionBuilder is supported at this time'));
  }
  htmlSection = section;
  rawHtml = $asSafeHtml(htmlSection.delegate).html;
  rawHtml = $substring_0(rawHtml, 7, rawHtml.length - 8);
  return $clinit_SafeHtmlUtils() , new SafeHtmlString(rawHtml);
}

defineClass(215, 137, $intern_21);
_.cellIsEditing = false;
_.columnWidthsDirty = false;
_.footerRefreshDisabled = false;
_.handlesSelection = false;
_.headerRefreshDisabled = false;
_.headersDirty = false;
_.isInteractive = false;
_.keyboardSelectedColumn = 0;
_.keyboardSelectedSubrow = 0;
_.lastKeyboardSelectedSubrow = 0;
_.legacyRenderRowValues = false;
_.skipRowHoverCheck = false;
_.skipRowHoverFloatElementCheck = false;
_.skipRowHoverStyleUpdate = false;
var TABLE_IMPL, template;
var Lcom_google_gwt_user_cellview_client_AbstractCellTable_2_classLit = createForClass('com.google.gwt.user.cellview.client', 'AbstractCellTable', 215);
function AbstractCellTable$2(val$focusable){
  this.val$focusable2 = val$focusable;
}

defineClass(219, 1, {}, AbstractCellTable$2);
_.execute_1 = function execute_4(){
  this.val$focusable2.focus();
}
;
var Lcom_google_gwt_user_cellview_client_AbstractCellTable$2_2_classLit = createForClass('com.google.gwt.user.cellview.client', 'AbstractCellTable/2', 219);
function AbstractCellTable$3(val$fieldUpdater, val$index, val$rowValue){
  this.val$fieldUpdater2 = val$fieldUpdater;
  this.val$index3 = val$index;
  this.val$rowValue4 = val$rowValue;
}

defineClass(220, 1, {}, AbstractCellTable$3);
_.update_0 = function update(value_0){
  this.val$fieldUpdater2.update(this.val$index3, this.val$rowValue4, value_0);
}
;
_.val$index3 = 0;
var Lcom_google_gwt_user_cellview_client_AbstractCellTable$3_2_classLit = createForClass('com.google.gwt.user.cellview.client', 'AbstractCellTable/3', 220);
function $onCellPreview(this$static, event_0){
  var eventType, isFocusable, keyboardPagingPolicy, keyboardPagingPolicy0, nativeEvent, relRow, target;
  nativeEvent = event_0.nativeEvent;
  eventType = $getType(event_0.nativeEvent);
  if ($equals_1('keydown', eventType) && !event_0.isCellEditing) {
    switch (($clinit_DOMImpl() , nativeEvent).keyCode | 0) {
      case 40:
        $setKeyboardSelectedRow_1(this$static, $getKeyboardSelectedRow(this$static.display_0.presenter) + 1);
        event_0.isCanceled = true;
        $preventDefault(event_0.nativeEvent);
        return;
      case 38:
        $setKeyboardSelectedRow_1(this$static, $getKeyboardSelectedRow(this$static.display_0.presenter) - 1);
        event_0.isCanceled = true;
        $preventDefault(event_0.nativeEvent);
        return;
      case 34:
        keyboardPagingPolicy0 = this$static.display_0.presenter.keyboardPagingPolicy;
        ($clinit_HasKeyboardPagingPolicy$KeyboardPagingPolicy() , CHANGE_PAGE) == keyboardPagingPolicy0?$setKeyboardSelectedRow_1(this$static, $getVisibleRange(this$static.display_0.presenter).length_0):INCREASE_RANGE == keyboardPagingPolicy0 && $setKeyboardSelectedRow_1(this$static, $getKeyboardSelectedRow(this$static.display_0.presenter) + 30);
        event_0.isCanceled = true;
        $preventDefault(event_0.nativeEvent);
        return;
      case 33:
        keyboardPagingPolicy = this$static.display_0.presenter.keyboardPagingPolicy;
        ($clinit_HasKeyboardPagingPolicy$KeyboardPagingPolicy() , CHANGE_PAGE) == keyboardPagingPolicy?$setKeyboardSelectedRow_1(this$static, -$getVisibleRange(this$static.display_0.presenter).length_0):INCREASE_RANGE == keyboardPagingPolicy && $setKeyboardSelectedRow_1(this$static, $getKeyboardSelectedRow(this$static.display_0.presenter) - 30);
        event_0.isCanceled = true;
        $preventDefault(event_0.nativeEvent);
        return;
      case 36:
        $setKeyboardSelectedRow_1(this$static, -$getVisibleRange(this$static.display_0.presenter).start_0);
        event_0.isCanceled = true;
        $preventDefault(event_0.nativeEvent);
        return;
      case 35:
        $setKeyboardSelectedRow_1(this$static, $getRowCount(this$static.display_0.presenter) - 1);
        event_0.isCanceled = true;
        $preventDefault(event_0.nativeEvent);
        return;
      case 32:
        event_0.isCanceled = true;
        $preventDefault(event_0.nativeEvent);
        return;
    }
  }
   else if ($equals_1('click', eventType)) {
    relRow = event_0.context.index_0 - $getVisibleRange(this$static.display_0.presenter).start_0;
    isFocusable = false;
    target = $getEventTarget(event_0.nativeEvent);
    isFocusable = $isFocusable((!impl_0 && (impl_0 = new CellBasedWidgetImplStandardBase) , impl_0), target);
    $setKeyboardSelectedRow_0(this$static.display_0, relRow, !isFocusable);
  }
   else if ($equals_1('focus', eventType)) {
    relRow = event_0.context.index_0 - $getVisibleRange(this$static.display_0.presenter).start_0;
    if ($getKeyboardSelectedRow(this$static.display_0.presenter) != relRow) {
      $setKeyboardSelectedRow_0(this$static.display_0, relRow, false);
      return;
    }
  }
}

function $setKeyboardSelectedRow_1(this$static, row){
  $setKeyboardSelectedRow_0(this$static.display_0, row, true);
}

function AbstractHasData$DefaultKeyboardSelectionHandler(display){
  this.display_0 = display;
}

defineClass(138, 1, $intern_22, AbstractHasData$DefaultKeyboardSelectionHandler);
_.onCellPreview = function onCellPreview(event_0){
  $onCellPreview(this, event_0);
}
;
var Lcom_google_gwt_user_cellview_client_AbstractHasData$DefaultKeyboardSelectionHandler_2_classLit = createForClass('com.google.gwt.user.cellview.client', 'AbstractHasData/DefaultKeyboardSelectionHandler', 138);
function $findInteractiveColumn(this$static, start_0, reverse){
  var consumedEvents, i, i0;
  if (this$static.table.isInteractive) {
    if (reverse) {
      for (i0 = start_0 - 1; i0 >= 0; i0--) {
        consumedEvents = $getColumn(this$static.table, i0).cell.consumedEvents;
        if (!!consumedEvents && consumedEvents.coll.size_1() > 0) {
          return i0;
        }
      }
      for (i = this$static.table.columns.array.length - 1; i >= start_0; i--) {
        consumedEvents = $getColumn(this$static.table, i).cell.consumedEvents;
        if (!!consumedEvents && consumedEvents.coll.size_1() > 0) {
          return i;
        }
      }
    }
     else {
      for (i0 = start_0 + 1; i0 < this$static.table.columns.array.length; i0++) {
        consumedEvents = $getColumn(this$static.table, i0).cell.consumedEvents;
        if (!!consumedEvents && consumedEvents.coll.size_1() > 0) {
          return i0;
        }
      }
      for (i = 0; i <= start_0; i++) {
        consumedEvents = $getColumn(this$static.table, i).cell.consumedEvents;
        if (!!consumedEvents && consumedEvents.coll.size_1() > 0) {
          return i;
        }
      }
    }
  }
   else {
    return 0;
  }
  return 0;
}

function AbstractCellTable$CellTableKeyboardSelectionHandler(table){
  AbstractHasData$DefaultKeyboardSelectionHandler.call(this, table);
  this.table = table;
}

defineClass(217, 138, $intern_22, AbstractCellTable$CellTableKeyboardSelectionHandler);
_.onCellPreview = function onCellPreview_0(event_0){
  var col, eventType, isRtl, keyCode, keyCodeLineEnd, keyCodeLineStart, nativeEvent, nextColumn, oldColumn, oldRow, prevColumn, relRow, stealFocus, subrow, target;
  nativeEvent = event_0.nativeEvent;
  eventType = $getType(event_0.nativeEvent);
  if ($equals_1('keydown', eventType) && !event_0.isCellEditing) {
    oldRow = $getKeyboardSelectedRow(this.table.presenter);
    oldColumn = this.table.keyboardSelectedColumn;
    isRtl = ($clinit_LocaleInfo() , false);
    keyCodeLineEnd = isRtl?37:39;
    keyCodeLineStart = isRtl?39:37;
    keyCode = ($clinit_DOMImpl() , nativeEvent).keyCode | 0;
    if (keyCode == keyCodeLineEnd) {
      nextColumn = $findInteractiveColumn(this, oldColumn, false);
      if (nextColumn <= oldColumn) {
        $setKeyboardSelectedRow_0(this.table, oldRow + 1, true);
        if ($getKeyboardSelectedRow(this.table.presenter) != oldRow) {
          $setKeyboardSelectedColumn(this.table, nextColumn, true);
          event_0.isCanceled = true;
          $preventDefault(event_0.nativeEvent);
          return;
        }
      }
       else {
        $setKeyboardSelectedColumn(this.table, nextColumn, true);
        event_0.isCanceled = true;
        $preventDefault(event_0.nativeEvent);
        return;
      }
    }
     else if (keyCode == keyCodeLineStart) {
      prevColumn = $findInteractiveColumn(this, oldColumn, true);
      if (prevColumn >= oldColumn) {
        $setKeyboardSelectedRow_0(this.table, oldRow - 1, true);
        if ($getKeyboardSelectedRow(this.table.presenter) != oldRow) {
          $setKeyboardSelectedColumn(this.table, prevColumn, true);
          event_0.isCanceled = true;
          $preventDefault(event_0.nativeEvent);
          return;
        }
      }
       else {
        $setKeyboardSelectedColumn(this.table, prevColumn, true);
        event_0.isCanceled = true;
        $preventDefault(event_0.nativeEvent);
        return;
      }
    }
  }
   else if ($equals_1('click', eventType) || $equals_1('focus', eventType)) {
    col = event_0.context.column;
    relRow = event_0.context.index_0 - $getVisibleRange(this.table.presenter).start_0;
    subrow = event_0.context.subindex;
    if (this.table.keyboardSelectedColumn != col || $getKeyboardSelectedRow(this.table.presenter) != relRow || this.table.keyboardSelectedSubrow != subrow) {
      stealFocus = false;
      if ($equals_1('click', eventType)) {
        target = $getEventTarget(event_0.nativeEvent);
        stealFocus = !$isFocusable((!impl_0 && (impl_0 = new CellBasedWidgetImplStandardBase) , impl_0), target);
      }
      $setKeyboardSelectedRow(this.table, relRow, subrow, stealFocus);
      $setKeyboardSelectedColumn(this.table, col, stealFocus);
    }
    return;
  }
  $onCellPreview(this, event_0);
}
;
var Lcom_google_gwt_user_cellview_client_AbstractCellTable$CellTableKeyboardSelectionHandler_2_classLit = createForClass('com.google.gwt.user.cellview.client', 'AbstractCellTable/CellTableKeyboardSelectionHandler', 217);
function $convertToSectionElement(this$static, table, sectionTag, rowHtml){
  var tableElem, sb, sb_0, sb_1;
  $clinit_DOM();
  setEventListener(this$static.tmpElem, table);
  sectionTag = $toLowerCase(sectionTag, ($clinit_Locale() , ROOT));
  if ($equals_1('tbody', sectionTag)) {
    $setInnerHTML(this$static.tmpElem, (sb = new StringBuilder , sb.string += '<table><tbody>' , $append_4(sb, rowHtml.html) , sb.string += '<\/tbody><\/table>' , new OnlyToBeUsedInGeneratedCodeStringBlessedAsSafeHtml(sb.string)).html);
  }
   else if ($equals_1('thead', sectionTag)) {
    $setInnerHTML(this$static.tmpElem, (sb_0 = new StringBuilder , sb_0.string += '<table><thead>' , $append_4(sb_0, rowHtml.html) , sb_0.string += '<\/thead><\/table>' , new OnlyToBeUsedInGeneratedCodeStringBlessedAsSafeHtml(sb_0.string)).html);
  }
   else if ($equals_1('tfoot', sectionTag)) {
    $setInnerHTML(this$static.tmpElem, (sb_1 = new StringBuilder , sb_1.string += '<table><tfoot>' , $append_4(sb_1, rowHtml.html) , sb_1.string += '<\/tfoot><\/table>' , new OnlyToBeUsedInGeneratedCodeStringBlessedAsSafeHtml(sb_1.string)).html);
  }
   else {
    throw toJs(new IllegalArgumentException_0('Invalid table section tag: ' + sectionTag));
  }
  tableElem = $getFirstChildElement(this$static.tmpElem);
  this$static.tmpElem.__listener = null;
  if ($equals_1('tbody', sectionTag)) {
    return tableElem.tBodies[0];
  }
   else if ($equals_1('thead', sectionTag)) {
    return tableElem.tHead;
  }
   else if ($equals_1('tfoot', sectionTag)) {
    return tableElem.tFoot;
  }
   else {
    throw toJs(new IllegalArgumentException_0('Invalid table section tag: ' + sectionTag));
  }
}

function $replaceAllRows(table, section, html){
  var nextSection, parent_0, parent0;
  $isAttached(table) || ($clinit_DOM() , setEventListener(table.element, table));
  parent0 = $getParentElement_0(($clinit_DOMImpl() , section));
  nextSection = $getNextSiblingElement(section);
  parent_0 = $getParentElement_0(section);
  !!parent_0 && parent_0.removeChild(section);
  $setInnerHTML(section, html.html);
  parent0.insertBefore(section, nextSection);
  $isAttached(table) || ($clinit_DOM() , table.element.__listener = null , undefined);
}

function $replaceChildren_0(this$static, table, section, html, startIndex, childCount){
  var absEndIndex, count, insertBefore, newChild, newSection, next, nextSection, parent_0, parent0;
  $isAttached(table) || ($clinit_DOM() , setEventListener(table.element, table));
  parent0 = $getParentElement_0(($clinit_DOMImpl() , section));
  nextSection = $getNextSiblingElement(section);
  parent_0 = $getParentElement_0(section);
  !!parent_0 && parent_0.removeChild(section);
  absEndIndex = $getVisibleRange(table.presenter).start_0 + startIndex + childCount;
  insertBefore = $getSubRowElement(table, startIndex + $getVisibleRange(table.presenter).start_0, 0);
  if (table.legacyRenderRowValues) {
    count = 0;
    while (!!insertBefore && count < childCount) {
      next = $getNextSiblingElement(insertBefore);
      section.removeChild(insertBefore);
      insertBefore = !next?null:next;
      ++count;
    }
  }
   else {
    while (!!insertBefore && $getRowValueIndex(table.tableBuilder, insertBefore) < absEndIndex) {
      next = $getNextSiblingElement(insertBefore);
      section.removeChild(insertBefore);
      insertBefore = !next?null:next;
    }
  }
  newSection = $convertToSectionElement(this$static, table, section.tagName, html);
  newChild = $getFirstChildElement_0(newSection);
  while (newChild) {
    next = $getNextSiblingElement(newChild);
    section.insertBefore(newChild, insertBefore);
    newChild = next;
  }
  parent0.insertBefore(section, nextSection);
  $isAttached(table) || ($clinit_DOM() , table.element.__listener = null , undefined);
}

function AbstractCellTable$Impl(){
  this.tmpElem = $createDivElement($doc);
}

defineClass(218, 1, {}, AbstractCellTable$Impl);
var Lcom_google_gwt_user_cellview_client_AbstractCellTable$Impl_2_classLit = createForClass('com.google.gwt.user.cellview.client', 'AbstractCellTable/Impl', 218);
function $buildRow(this$static, rowValue, absRowIndex){
  this$static.rowIndex = absRowIndex;
  this$static.subrowIndex = 0;
  $buildRowImpl(this$static, rowValue, absRowIndex);
}

function $finish(this$static){
  while (this$static.tbody.delegate_0.stack_0.size_0 > 0) {
    $end_0(this$static.tbody.delegate_0, 'tbody');
  }
  return this$static.tbody;
}

function $getCellId(elem){
  var cellId;
  if (!elem) {
    return null;
  }
  cellId = ($clinit_DOMImpl() , elem).getAttribute('__gwt_cell') || '';
  return cellId == null || cellId.length == 0?null:cellId;
}

function $getColumn_0(this$static, elem){
  var cellId;
  return cellId = $getCellId(elem) , cellId == null?null:castTo($getStringValue(this$static.idToCellMap, cellId), 34);
}

function $getRowValueIndex(this$static, row){
  try {
    return __parseAndValidateInt(($clinit_DOMImpl() , row).getAttribute('__gwt_row') || '');
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 24)) {
      return row.sectionRowIndex + $getVisibleRange(this$static.cellTable.presenter).start_0;
    }
     else 
      throw toJs($e0);
  }
}

function $getSubrowValueIndex(row){
  try {
    return __parseAndValidateInt(($clinit_DOMImpl() , row).getAttribute('__gwt_subrow') || '');
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 24)) {
      return 0;
    }
     else 
      throw toJs($e0);
  }
}

function $renderCell(this$static, builder, context, column, rowValue){
  var cellBuilder, cellId, theColumn;
  cellId = castToString($get_1(this$static.cellToIdMap, column));
  if (cellId == null) {
    cellId = 'cell-' + $createUniqueId($doc);
    $putStringValue(this$static.idToCellMap, cellId, column);
    $put_1(this$static.cellToIdMap, column, cellId);
  }
  $attribute_0(builder.delegate, '__gwt_cell', cellId);
  cellBuilder = new SafeHtmlBuilder;
  if (column) {
    theColumn = column;
    $render(theColumn.cell, context, theColumn.getValue(rowValue), cellBuilder);
  }
   else {
    $render(column.cell, context, column.getValue(rowValue), cellBuilder);
  }
  $html(builder, new SafeHtmlString(cellBuilder.sb.string));
}

function $start(this$static, isRebuildingAllRows){
  this$static.tbody = (!instance_1 && (instance_1 = new HtmlBuilderFactory) , $startTableSection(new HtmlBuilderImpl, 'tbody'));
  if (isRebuildingAllRows) {
    $reset(this$static.cellToIdMap);
    $reset(this$static.idToCellMap);
  }
}

function $startRow(this$static){
  var row;
  while (this$static.tbody.delegate_0.stack_0.size_0 > 1) {
    $end(this$static.tbody.delegate_0);
  }
  if (this$static.tbody.delegate_0.stack_0.size_0 < 1) {
    throw toJs(new IllegalStateException_0('Cannot start a row.  Did you call TableRowBuilder.end() too many times?'));
  }
  row = $startTR(this$static.tbody.delegate);
  $attribute_1(row, '__gwt_row', this$static.rowIndex);
  $attribute_1(row, '__gwt_subrow', this$static.subrowIndex);
  ++this$static.subrowIndex;
  return row;
}

defineClass(347, 1, {});
_.rowIndex = 0;
_.subrowIndex = 0;
var Lcom_google_gwt_user_cellview_client_AbstractCellTableBuilder_2_classLit = createForClass('com.google.gwt.user.cellview.client', 'AbstractCellTableBuilder', 347);
function AbstractCellTable_TemplateImpl(){
}

defineClass(346, 1, {}, AbstractCellTable_TemplateImpl);
var Lcom_google_gwt_user_cellview_client_AbstractCellTable_1TemplateImpl_2_classLit = createForClass('com.google.gwt.user.cellview.client', 'AbstractCellTable_TemplateImpl', 346);
function AbstractHasData$1(val$elem){
  this.val$elem1 = val$elem;
  $setElement(this, this.val$elem1);
}

defineClass(223, 8, $intern_20, AbstractHasData$1);
var Lcom_google_gwt_user_cellview_client_AbstractHasData$1_2_classLit = createForClass('com.google.gwt.user.cellview.client', 'AbstractHasData/1', 223);
function $clinit_AbstractHasData$RedrawEvent(){
  $clinit_AbstractHasData$RedrawEvent = emptyMethod;
  TYPE_4 = new GwtEvent$Type;
}

function AbstractHasData$RedrawEvent(){
  $clinit_AbstractHasData$RedrawEvent();
}

defineClass(139, 439, {}, AbstractHasData$RedrawEvent);
_.dispatch = function dispatch_4(handler){
  throwClassCastExceptionUnlessNull(handler);
  null.$_nullMethod();
}
;
_.getAssociatedType_0 = function getAssociatedType_15(){
  return TYPE_4;
}
;
_.getAssociatedType = function getAssociatedType_14(){
  return TYPE_4;
}
;
var TYPE_4;
var Lcom_google_gwt_user_cellview_client_AbstractHasData$RedrawEvent_2_classLit = createForClass('com.google.gwt.user.cellview.client', 'AbstractHasData/RedrawEvent', 139);
function $addHandler_1(this$static, handler, type_0){
  return $addHandler_0(this$static.hasData, handler, type_0);
}

function $renderRowValues(this$static){
  var sb;
  try {
    sb = new SafeHtmlBuilder;
    this$static.hasData.legacyRenderRowValues = false;
    return new SafeHtmlString(sb.sb.string);
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 27)) {
      return null;
    }
     else 
      throw toJs($e0);
  }
}

function $replaceAllChildren_0(this$static, values, stealFocus){
  var elem, html, lastArg;
  html = $renderRowValues((lastArg = this$static , $getVisibleRange(this$static.hasData.presenter) , lastArg));
  this$static.hasData.isFocused = this$static.hasData.isFocused || stealFocus;
  this$static.wasFocused = this$static.hasData.isFocused;
  this$static.hasData.isRefreshing = true;
  $replaceAllChildren(this$static.hasData, values, html);
  this$static.hasData.isRefreshing = false;
  elem = $getKeyboardSelectedElement($getKeyboardSelectedTableCellElement(this$static.hasData));
  if (elem) {
    $setFocusable(this$static.hasData, elem, true);
    this$static.hasData.isFocused && $onFocus(this$static.hasData);
  }
  $fireEvent_0(this$static.hasData, ($getVisibleItems(this$static.hasData.presenter) , new AbstractHasData$View$2));
  $fireEvent_0(this$static.hasData, new AbstractHasData$RedrawEvent);
}

function $replaceChildren_1(this$static, values, start_0, stealFocus){
  var elem, html, lastArg;
  html = $renderRowValues((lastArg = this$static , $getVisibleRange(this$static.hasData.presenter).start_0 + start_0 , lastArg));
  this$static.hasData.isFocused = this$static.hasData.isFocused || stealFocus;
  this$static.wasFocused = this$static.hasData.isFocused;
  this$static.hasData.isRefreshing = true;
  $replaceChildren(this$static.hasData, values, start_0, html);
  this$static.hasData.isRefreshing = false;
  elem = $getKeyboardSelectedElement($getKeyboardSelectedTableCellElement(this$static.hasData));
  if (elem) {
    $setFocusable(this$static.hasData, elem, true);
    this$static.hasData.isFocused && $onFocus(this$static.hasData);
  }
  $fireEvent_0(this$static.hasData, ($getVisibleItems(this$static.hasData.presenter) , new AbstractHasData$View$2));
  $fireEvent_0(this$static.hasData, new AbstractHasData$RedrawEvent);
}

function $resetFocus(this$static){
  this$static.wasFocused && (!impl_0 && (impl_0 = new CellBasedWidgetImplStandardBase) , $resetFocus_0(new AbstractHasData$View$1(this$static)));
}

function $setKeyboardSelected_0(this$static, index_0, seleted, stealFocus){
  this$static.hasData.isFocused = this$static.hasData.isFocused || stealFocus;
  $setKeyboardSelected(this$static.hasData, index_0, seleted, stealFocus);
}

function $setLoadingState(this$static, state){
  this$static.hasData.isRefreshing = true;
  $onLoadingStateChanged(this$static.hasData, state);
  this$static.hasData.isRefreshing = false;
}

function AbstractHasData$View(hasData){
  this.hasData = hasData;
}

defineClass(221, 1, {}, AbstractHasData$View);
_.wasFocused = false;
var Lcom_google_gwt_user_cellview_client_AbstractHasData$View_2_classLit = createForClass('com.google.gwt.user.cellview.client', 'AbstractHasData/View', 221);
function AbstractHasData$View$1(this$1){
  this.this$11 = this$1;
}

defineClass(222, 1, {}, AbstractHasData$View$1);
_.execute_1 = function execute_5(){
  var elem;
  if (!$resetFocusOnCell(this.this$11.hasData)) {
    elem = $getKeyboardSelectedElement($getKeyboardSelectedTableCellElement(this.this$11.hasData));
    !!elem && (elem.focus() , undefined);
  }
}
;
var Lcom_google_gwt_user_cellview_client_AbstractHasData$View$1_2_classLit = createForClass('com.google.gwt.user.cellview.client', 'AbstractHasData/View/1', 222);
function AbstractHasData$View$2(){
}

defineClass(140, 440, {}, AbstractHasData$View$2);
var Lcom_google_gwt_user_cellview_client_AbstractHasData$View$2_2_classLit = createForClass('com.google.gwt.user.cellview.client', 'AbstractHasData/View/2', 140);
function $buildFooter(this$static){
  if (!this$static.isFooter) {
    throw toJs(new UnsupportedOperationException_0('Cannot build footer because this builder is designated to build a header'));
  }
  return $buildHeaderOrFooter(this$static);
}

function $buildHeader(this$static){
  if (this$static.isFooter) {
    throw toJs(new UnsupportedOperationException_0('Cannot build header because this builder is designated to build a footer'));
  }
  return $buildHeaderOrFooter(this$static);
}

function $buildHeaderOrFooter(this$static){
  this$static.section = this$static.isFooter?(!instance_1 && (instance_1 = new HtmlBuilderFactory) , $startTableSection(new HtmlBuilderImpl, 'tfoot')):(!instance_1 && (instance_1 = new HtmlBuilderFactory) , $startTableSection(new HtmlBuilderImpl, 'thead'));
  $clear(this$static.idToHeaderMap);
  $reset(this$static.idToColumnMap);
  this$static.rowIndex = 0;
  if (!$buildHeaderOrFooterImpl(this$static)) {
    return null;
  }
  while (this$static.section.delegate_0.stack_0.size_0 > 0) {
    $end(this$static.section.delegate_0);
  }
  return this$static.section;
}

function $getColumn_1(this$static, elem){
  var cellId;
  cellId = $getElementAttribute(elem, '__gwt_column');
  return cellId == null?null:castTo($getStringValue(this$static.idToColumnMap, cellId), 18);
}

function $getElementAttribute(elem, attribute){
  var value_0;
  if (!elem) {
    return null;
  }
  value_0 = $getAttribute(($clinit_DOMImpl() , elem), attribute);
  return value_0 == null || value_0.length == 0?null:value_0;
}

function $getHeader_0(this$static, elem){
  var headerId;
  headerId = $getElementAttribute(elem, '__gwt_header');
  return headerId == null?null:castTo($getValue(this$static.idToHeaderMap, headerId), 78);
}

function $getSortIcon(this$static){
  var proto;
  if (!this$static.sortDescIconHtml) {
    proto = create_1(($clinit_CellTable_Resources_default_InlineClientBundleGenerator$cellTableSortDescendingInitializer() , cellTableSortDescending));
    this$static.sortDescIconHtml = ($clinit_SafeHtmlUtils() , new SafeHtmlString($getSafeHtml(proto.url_0, proto.left_0, proto.top_0, proto.width_0, proto.height_0).html));
  }
  return this$static.sortDescIconHtml;
}

function $renderHeader(this$static, out, context, header){
  var headerId, sb;
  headerId = castToString($getKey(this$static.idToHeaderMap, header));
  if (headerId == null) {
    headerId = 'header-' + $createUniqueId($doc);
    $put(this$static.idToHeaderMap, headerId, header);
  }
  $attribute_0(out.delegate, '__gwt_header', headerId);
  sb = new SafeHtmlBuilder;
  $render(header.cell, context, header.text_0, sb);
  out.html_0(new SafeHtmlString(sb.sb.string));
}

function $renderSortableHeader(this$static, out, context, header, isSorted){
  var halfHeight, headerContainer, iconWidth, imageHolder, lastArg, lastArg0, lastArg1, lastArg2, lastArg3, lastArg4, lastArg5, outerDiv, posRight, style;
  headerContainer = out;
  isSorted = isSorted && !this$static.isFooter;
  if (isSorted) {
    posRight = ($clinit_LocaleInfo() , !this$static.isSortIconStartOfLine);
    iconWidth = this$static.sortDescIconWidth;
    halfHeight = this$static.sortDescIconHalfHeight;
    outerDiv = $startDiv(out.delegate);
    style = $trustedProperty($position(outerDiv.delegate_0.stylesBuilder, ($clinit_Style$Position() , RELATIVE)), 'zoom');
    posRight?$paddingRight(style, (lastArg0 = iconWidth , $clinit_Style$Unit() , lastArg0)):$paddingLeft(style, (lastArg1 = iconWidth , $clinit_Style$Unit() , lastArg1));
    $endStyle(style.delegate);
    imageHolder = $startDiv(outerDiv.delegate);
    style = $marginTop($styleProperty((lastArg3 = $styleProperty((lastArg2 = $position(outerDiv.delegate_0.stylesBuilder, ABSOLUTE) , $clinit_Style$Unit() , lastArg2).delegate, new SafeStylesString('top:50.0%;')) , $clinit_Style$Unit() , lastArg3).delegate, new SafeStylesString('line-height:0.0px;')), (lastArg4 = -halfHeight , lastArg4));
    posRight?$styleProperty((lastArg5 = style , lastArg5).delegate, new SafeStylesString('right:0.0px;')):$styleProperty((lastArg = style , lastArg).delegate, new SafeStylesString('left:0.0px;'));
    $endStyle(style.delegate);
    $html(imageHolder, $getSortIcon(this$static));
    $end_0(imageHolder.delegate_0, 'div');
    headerContainer = $startDiv(outerDiv.delegate);
  }
  $renderHeader(this$static, headerContainer, context, header);
  if (isSorted) {
    $end_0(headerContainer.delegate_0, 'div');
    $end_0(headerContainer.delegate_0, 'div');
  }
}

function $startRow_0(this$static){
  var row;
  while (this$static.section.delegate_0.stack_0.size_0 > 1) {
    $end(this$static.section.delegate_0);
  }
  if (this$static.section.delegate_0.stack_0.size_0 < 1) {
    throw toJs(new IllegalStateException_0('Cannot start a row.  Did you call TableRowBuilder.end() too many times?'));
  }
  row = $startTR(this$static.section.delegate);
  $attribute_1(row, '__gwt_header_row', this$static.rowIndex);
  ++this$static.rowIndex;
  return row;
}

function AbstractHeaderOrFooterBuilder(table, isFooter){
  var asc, desc;
  this.idToColumnMap = new HashMap;
  this.idToHeaderMap = new AbstractHeaderOrFooterBuilder$TwoWayHashMap;
  this.isFooter = isFooter;
  this.table = table;
  asc = ($clinit_CellTable_Resources_default_InlineClientBundleGenerator$cellTableSortAscendingInitializer() , cellTableSortAscending);
  desc = ($clinit_CellTable_Resources_default_InlineClientBundleGenerator$cellTableSortDescendingInitializer() , cellTableSortDescending);
  !!asc && toInt_0(fromDouble_0($wnd.Math.round(asc.height_0 / 2)));
  if (desc) {
    this.sortDescIconWidth = desc.width_0 + 6;
    this.sortDescIconHalfHeight = toInt_0(fromDouble_0($wnd.Math.round(desc.height_0 / 2)));
  }
   else {
    this.sortDescIconWidth = 0;
    this.sortDescIconHalfHeight = 0;
  }
}

defineClass(349, 1, {});
_.isFooter = false;
_.isSortIconStartOfLine = true;
_.rowIndex = 0;
_.sortDescIconHalfHeight = 0;
_.sortDescIconWidth = 0;
var Lcom_google_gwt_user_cellview_client_AbstractHeaderOrFooterBuilder_2_classLit = createForClass('com.google.gwt.user.cellview.client', 'AbstractHeaderOrFooterBuilder', 349);
function $clear(this$static){
  $reset(this$static.keyToValue);
  $reset(this$static.valueToKey);
}

function $getKey(this$static, value_0){
  return $get_1(this$static.valueToKey, value_0);
}

function $getValue(this$static, key){
  return $getStringValue(this$static.keyToValue, key);
}

function $put(this$static, key, value_0){
  $putStringValue(this$static.keyToValue, key, value_0);
  $put_1(this$static.valueToKey, value_0, key);
}

function AbstractHeaderOrFooterBuilder$TwoWayHashMap(){
  this.keyToValue = new HashMap;
  this.valueToKey = new HashMap;
}

defineClass(350, 1, {}, AbstractHeaderOrFooterBuilder$TwoWayHashMap);
var Lcom_google_gwt_user_cellview_client_AbstractHeaderOrFooterBuilder$TwoWayHashMap_2_classLit = createForClass('com.google.gwt.user.cellview.client', 'AbstractHeaderOrFooterBuilder/TwoWayHashMap', 350);
function $isFocusable(this$static, elem){
  return $contains_0(this$static.focusableTypes, $toLowerCase(($clinit_DOMImpl() , elem).tagName, ($clinit_Locale() , ROOT))) || $getTabIndex(elem) >= 0;
}

function $sinkEvents_0(this$static, widget, typeNames){
  var entry, eventsToSink, outerIter, typeInt, typeName, typeName$iterator;
  eventsToSink = 0;
  for (typeName$iterator = (outerIter = new AbstractHashMap$EntrySetIterator((new AbstractHashMap$EntrySet((new AbstractMap$1(typeNames.map_0)).this$01)).this$01) , new AbstractMap$1$1(outerIter)); typeName$iterator.val$outerIter2.hasNext;) {
    typeName = (entry = $next_3(typeName$iterator.val$outerIter2) , castToString(entry.getKey()));
    typeInt = $eventGetTypeInt(($clinit_DOM() , typeName));
    if (typeInt < 0) {
      sinkBitlessEvent(widget.element, typeName);
    }
     else {
      typeInt = $sinkEvent(this$static, widget, typeName);
      typeInt > 0 && (eventsToSink |= typeInt);
    }
  }
  eventsToSink > 0 && (widget.eventsToSink == -1?sinkEvents(($clinit_DOM() , widget.element), eventsToSink | (widget.element.__eventBits || 0)):(widget.eventsToSink |= eventsToSink));
}

defineClass(335, 1, {});
var impl_0;
var Lcom_google_gwt_user_cellview_client_CellBasedWidgetImpl_2_classLit = createForClass('com.google.gwt.user.cellview.client', 'CellBasedWidgetImpl', 335);
function $initEventSystem(){
  dispatchNonBubblingEvent = $entry(function(evt){
    handleNonBubblingEvent(evt);
  }
  );
}

function $sinkEvent(this$static, widget, typeName){
  var elem;
  if ($contains_0(this$static.nonBubblingEvents, typeName)) {
    !dispatchNonBubblingEvent && $initEventSystem();
    elem = ($clinit_DOM() , widget.element);
    if (!$equals_1('true', $getAttribute(($clinit_DOMImpl() , elem), '__gwtCellBasedWidgetImplDispatching' + typeName))) {
      elem.setAttribute('__gwtCellBasedWidgetImplDispatching' + typeName, 'true');
      elem.addEventListener(typeName, dispatchNonBubblingEvent, true);
    }
    return -1;
  }
   else {
    return $eventGetTypeInt(($clinit_DOM() , typeName));
  }
}

function handleNonBubblingEvent(event_0){
  var eventTarget, listener, target, typeName;
  eventTarget = $eventGetTarget(($clinit_DOMImpl() , event_0));
  if (!is_0(eventTarget)) {
    return;
  }
  target = eventTarget;
  typeName = event_0.type;
  listener = ($clinit_DOM() , getEventListener(target));
  while (!!target && !listener) {
    target = $getParentElement_0(target);
    !!target && $equals_1('true', $getAttribute(target, '__gwtCellBasedWidgetImplDispatching' + typeName)) && (listener = getEventListener(target));
  }
  !!listener && dispatchEvent_0(event_0, target, listener);
}

defineClass(336, 335, {});
var dispatchNonBubblingEvent;
var Lcom_google_gwt_user_cellview_client_CellBasedWidgetImplStandard_2_classLit = createForClass('com.google.gwt.user.cellview.client', 'CellBasedWidgetImplStandard', 336);
function $resetFocus_0(command){
  $scheduleDeferred(($clinit_SchedulerImpl() , INSTANCE), command);
}

function CellBasedWidgetImplStandardBase(){
  this.focusableTypes = new HashSet;
  $add_7(this.focusableTypes, 'select');
  $add_7(this.focusableTypes, 'input');
  $add_7(this.focusableTypes, 'textarea');
  $add_7(this.focusableTypes, 'option');
  $add_7(this.focusableTypes, 'button');
  $add_7(this.focusableTypes, 'label');
  this.nonBubblingEvents = new HashSet;
  $add_7(this.nonBubblingEvents, 'focus');
  $add_7(this.nonBubblingEvents, 'blur');
  $add_7(this.nonBubblingEvents, 'load');
  $add_7(this.nonBubblingEvents, 'error');
}

defineClass(44, 336, {}, CellBasedWidgetImplStandardBase);
var Lcom_google_gwt_user_cellview_client_CellBasedWidgetImplStandardBase_2_classLit = createForClass('com.google.gwt.user.cellview.client', 'CellBasedWidgetImplStandardBase', 44);
function $doSetColumnWidth(this$static, column, width_0){
  this$static.colGroupEnabled && (width_0 == null?($ensureTableColElement(this$static, column).style['width'] = '' , undefined):($ensureTableColElement(this$static, column).style['width'] = width_0 , undefined));
}

function $ensureTableColElement(this$static, index_0){
  var i;
  for (i = this$static.colgroup.childNodes.length; i <= index_0; i++) {
    $appendChild(this$static.colgroup, $createColElement($doc));
  }
  return $getChild(this$static.colgroup, index_0);
}

function $onLoadingStateChanged(this$static, state){
  var message;
  message = null;
  state == ($clinit_LoadingStateChangeEvent$LoadingState() , LOADING)?(message = this$static.loadingIndicatorContainer):state == LOADED && $isEmpty(this$static.presenter) && (message = this$static.emptyTableWidgetContainer);
  !!message && $showWidget(this$static.messagesPanel, $getWidgetIndex(this$static.messagesPanel, message));
  $setColSpan(this$static.tbodyLoadingCell, $wnd.Math.max(1, $wnd.Math.max(this$static.columns.array.length, 0)));
  $showOrHide(this$static.tbody, !message);
  $showOrHide(this$static.tbodyLoading, !!message);
  $fireEvent_0(this$static, new LoadingStateChangeEvent);
}

function $refreshColumnWidths_0(this$static){
  var colCount, i, i0, lastColumn;
  $refreshColumnWidths(this$static);
  if (this$static.colGroupEnabled) {
    colCount = this$static.colgroup.childNodes.length;
    lastColumn = $wnd.Math.max(this$static.columns.array.length, 0);
    for (i0 = 0; i0 < lastColumn; i0++) {
      $ensureTableColElement(this$static, i0).style['display'] = '';
    }
    for (i = colCount - 1; i >= lastColumn; i--) {
      this$static.colGroupEnabled && ($ensureTableColElement(this$static, i).style['width'] = '0px' , undefined);
      $ensureTableColElement(this$static, i).style['display'] = ($clinit_Style$Display() , 'none');
    }
  }
}

function CellTable(){
  var loadingImg;
  !DEFAULT_RESOURCES && (DEFAULT_RESOURCES = new CellTable_Resources_default_InlineClientBundleGenerator);
  CellTable_0.call(this, (loadingImg = ($clinit_CellTable_Resources_default_InlineClientBundleGenerator$cellTableLoadingInitializer() , cellTableLoading) , !loadingImg?null:new Image_0(loadingImg)));
}

function CellTable_0(loadingIndicator){
  CellTable_1.call(this, loadingIndicator);
}

function CellTable_1(loadingIndicator){
  var eventTypes, lastArg, tr;
  AbstractCellTable.call(this, $createTableElement($doc), (lastArg = 15 , new CellTable$ResourcesAdapter , lastArg));
  this.emptyTableWidgetContainer = new SimplePanel;
  this.loadingIndicatorContainer = new SimplePanel;
  this.messagesPanel = new DeckPanel;
  this.colGroupEnabled = true;
  this.style_0 = ($clinit_CellTable_Resources_default_InlineClientBundleGenerator$cellTableStyleInitializer() , cellTableStyle);
  $ensureInjected(this.style_0);
  this.colGroupEnabled = true;
  this.table = ($clinit_DOM() , this.element);
  this.table.cellSpacing = 0;
  this.colgroup = $createColGroupElement($doc);
  $appendChild(this.table, this.colgroup);
  this.thead = this.table.createTHead();
  if (this.table.tBodies.length > 0) {
    this.tbody = this.table.tBodies[0];
  }
   else {
    this.tbody = $createTBodyElement($doc);
    $appendChild(this.table, this.tbody);
  }
  this.tbodyLoading = $createTBodyElement($doc);
  $appendChild(this.table, this.tbodyLoading);
  this.tfoot = this.table.createTFoot();
  this.tbodyLoadingCell = $createTDElement($doc);
  tr = $createTRElement($doc);
  $appendChild(this.tbodyLoading, tr);
  $appendChild(tr, this.tbodyLoadingCell);
  this.tbodyLoadingCell.align = 'center';
  $appendChild(this.tbodyLoadingCell, $getElement(this.messagesPanel));
  this.messagesPanel.setParent(this);
  $add_1(this.messagesPanel, this.emptyTableWidgetContainer);
  $add_1(this.messagesPanel, this.loadingIndicatorContainer);
  $setStyleName(this.loadingIndicatorContainer, 'GBG2FFLDOD');
  $setWidget(this.loadingIndicatorContainer, loadingIndicator);
  eventTypes = new HashSet;
  $putStringValue(eventTypes.map_0, 'mouseover', eventTypes);
  $putStringValue(eventTypes.map_0, 'mouseout', eventTypes);
  $sinkEvents_0((!impl_0 && (impl_0 = new CellBasedWidgetImplStandardBase) , impl_0), this, eventTypes);
}

defineClass(76, 215, $intern_21, CellTable);
_.doAttachChildren = function doAttachChildren_0(){
  this.messagesPanel.onAttach();
}
;
_.doDetachChildren = function doDetachChildren_0(){
  this.messagesPanel.onDetach();
}
;
_.colGroupEnabled = false;
var DEFAULT_RESOURCES;
var Lcom_google_gwt_user_cellview_client_CellTable_2_classLit = createForClass('com.google.gwt.user.cellview.client', 'CellTable', 76);
function CellTable$ResourcesAdapter(){
  $clinit_CellTable_Resources_default_InlineClientBundleGenerator$cellTableStyleInitializer();
}

defineClass(216, 1, {}, CellTable$ResourcesAdapter);
var Lcom_google_gwt_user_cellview_client_CellTable$ResourcesAdapter_2_classLit = createForClass('com.google.gwt.user.cellview.client', 'CellTable/ResourcesAdapter', 216);
function CellTable_Resources_default_InlineClientBundleGenerator(){
}

defineClass(325, 1, {}, CellTable_Resources_default_InlineClientBundleGenerator);
var cellTableLoading, cellTableSortAscending, cellTableSortDescending, cellTableStyle;
var Lcom_google_gwt_user_cellview_client_CellTable_1Resources_1default_1InlineClientBundleGenerator_2_classLit = createForClass('com.google.gwt.user.cellview.client', 'CellTable_Resources_default_InlineClientBundleGenerator', 325);
function $ensureInjected(this$static){
  if (!this$static.injected) {
    this$static.injected = true;
    $clinit_StyleInjector();
    inject(($clinit_LocaleInfo() , '.GBG2FFLDED{border-top:2px solid #6f7277;padding:3px 15px;text-align:left;color:#4b4a4a;text-shadow:#ddf 1px 1px 0;overflow:hidden;}.GBG2FFLDFD{border-bottom:2px solid #6f7277;padding:3px 15px;text-align:left;color:#4b4a4a;text-shadow:#ddf 1px 1px 0;overflow:hidden;}.GBG2FFLDOC{padding:2px 15px;overflow:hidden;}.GBG2FFLDDE{cursor:pointer;cursor:hand;}.GBG2FFLDDE:hover{color:#6c6b6b;}.GBG2FFLDPC{background:#fff;}.GBG2FFLDAD{border:2px solid #fff;}.GBG2FFLDPD{background:#f3f7fb;}.GBG2FFLDAE{border:2px solid #f3f7fb;}.GBG2FFLDGD{background:#eee;}.GBG2FFLDHD{border:2px solid #eee;}.GBG2FFLDJD{background:#ffc;}.GBG2FFLDKD{border:2px solid #ffc;}.GBG2FFLDBE{background:#628cd5;color:white;height:auto;overflow:auto;}.GBG2FFLDCE{border:2px solid #628cd5;}.GBG2FFLDID{border:2px solid #d7dde8;}.GBG2FFLDOD{margin:30px;}'));
    return true;
  }
  return false;
}

function CellTable_Resources_default_InlineClientBundleGenerator$1(){
}

defineClass(326, 1, {}, CellTable_Resources_default_InlineClientBundleGenerator$1);
_.injected = false;
var Lcom_google_gwt_user_cellview_client_CellTable_1Resources_1default_1InlineClientBundleGenerator$1_2_classLit = createForClass('com.google.gwt.user.cellview.client', 'CellTable_Resources_default_InlineClientBundleGenerator/1', 326);
function $clinit_CellTable_Resources_default_InlineClientBundleGenerator$cellTableLoadingInitializer(){
  $clinit_CellTable_Resources_default_InlineClientBundleGenerator$cellTableLoadingInitializer = emptyMethod;
  cellTableLoading = new ImageResourcePrototype(($clinit_UriUtils() , new SafeUriString(($clinit_LocaleInfo() , 'data:image/gif;base64,R0lGODlhKwALAPEAAP///0tKSqampktKSiH/C05FVFNDQVBFMi4wAwEAAAAh/hpDcmVhdGVkIHdpdGggYWpheGxvYWQuaW5mbwAh+QQJCgAAACwAAAAAKwALAAACMoSOCMuW2diD88UKG95W88uF4DaGWFmhZid93pq+pwxnLUnXh8ou+sSz+T64oCAyTBUAACH5BAkKAAAALAAAAAArAAsAAAI9xI4IyyAPYWOxmoTHrHzzmGHe94xkmJifyqFKQ0pwLLgHa82xrekkDrIBZRQab1jyfY7KTtPimixiUsevAAAh+QQJCgAAACwAAAAAKwALAAACPYSOCMswD2FjqZpqW9xv4g8KE7d54XmMpNSgqLoOpgvC60xjNonnyc7p+VKamKw1zDCMR8rp8pksYlKorgAAIfkECQoAAAAsAAAAACsACwAAAkCEjgjLltnYmJS6Bxt+sfq5ZUyoNJ9HHlEqdCfFrqn7DrE2m7Wdj/2y45FkQ13t5itKdshFExC8YCLOEBX6AhQAADsAAAAAAAAAAAA='))), 43, 11);
}

function $clinit_CellTable_Resources_default_InlineClientBundleGenerator$cellTableSortAscendingInitializer(){
  $clinit_CellTable_Resources_default_InlineClientBundleGenerator$cellTableSortAscendingInitializer = emptyMethod;
  cellTableSortAscending = new ImageResourcePrototype(($clinit_UriUtils() , new SafeUriString(($clinit_LocaleInfo() , 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAsAAAAHCAYAAADebrddAAAAjUlEQVR4XmNgwALyKrumFRf3iKCLY4D8yq4qoOL/eRWd29HlUEBeeYdNXmXnfzCuAON6dDVgALI2t6LzMUhRLkghRNO/vKpOR3S1DLmVnTsgCrqgGGp6Zeez/KpWcbhCoO4mJEls+EBCfT0HQ15pl2pueedZoNUXQDRQ4jKQfTkPhCvB+HxuRdd1oM0hAPwcZIjP6ejiAAAAAElFTkSuQmCC'))), 11, 7);
}

function $clinit_CellTable_Resources_default_InlineClientBundleGenerator$cellTableSortDescendingInitializer(){
  $clinit_CellTable_Resources_default_InlineClientBundleGenerator$cellTableSortDescendingInitializer = emptyMethod;
  cellTableSortDescending = new ImageResourcePrototype(($clinit_UriUtils() , new SafeUriString(($clinit_LocaleInfo() , 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAsAAAAHCAYAAADebrddAAAAj0lEQVR4XmPIrewMya3oup5X2XkeiC/nVXRezgViEDu3vPMskH0BROeVdqkyJNTXcwAlDgDxfwxcAaWrOpsYYCC/qlUcKPgMLlnZBcWd/4E274ArhAGgbkeg5D+wApCmCjD9uLi4RwRdLRgAFdQjTAfi8g4bdDUoAKh4O8gJ+ZVdVehyGABkLVDxNHRxEAAAkCpkiGG1rZcAAAAASUVORK5CYII='))), 11, 7);
}

function $clinit_CellTable_Resources_default_InlineClientBundleGenerator$cellTableStyleInitializer(){
  $clinit_CellTable_Resources_default_InlineClientBundleGenerator$cellTableStyleInitializer = emptyMethod;
  cellTableStyle = new CellTable_Resources_default_InlineClientBundleGenerator$1;
}

function $clinit_HasHorizontalAlignment(){
  $clinit_HasHorizontalAlignment = emptyMethod;
  ALIGN_CENTER = new HasHorizontalAlignment$HorizontalAlignmentConstant(($clinit_Style$TextAlign() , 'center'));
  new HasHorizontalAlignment$HorizontalAlignmentConstant('justify');
  ALIGN_LEFT = new HasHorizontalAlignment$HorizontalAlignmentConstant('left');
  new HasHorizontalAlignment$HorizontalAlignmentConstant('right');
  ALIGN_LOCALE_START = ($clinit_LocaleInfo() , ALIGN_LEFT);
  ALIGN_DEFAULT = ALIGN_LOCALE_START;
}

var ALIGN_CENTER, ALIGN_DEFAULT, ALIGN_LEFT, ALIGN_LOCALE_START;
function $clinit_HasVerticalAlignment(){
  $clinit_HasVerticalAlignment = emptyMethod;
  new HasVerticalAlignment$VerticalAlignmentConstant('bottom');
  new HasVerticalAlignment$VerticalAlignmentConstant('middle');
  ALIGN_TOP = new HasVerticalAlignment$VerticalAlignmentConstant('top');
}

var ALIGN_TOP;
function $setFieldUpdater(this$static, fieldUpdater){
  this$static.fieldUpdater = fieldUpdater;
}

function Column(cell){
  this.cell = cell;
}

defineClass(18, 1, $intern_23);
_.getCell = function getCell(){
  return this.cell;
}
;
_.getFieldUpdater = function getFieldUpdater(){
  return this.fieldUpdater;
}
;
var Lcom_google_gwt_user_cellview_client_Column_2_classLit = createForClass('com.google.gwt.user.cellview.client', 'Column', 18);
function Column$1(this$0, val$index, val$object){
  this.this$01 = this$0;
  this.val$index2 = val$index;
  this.val$object3 = val$object;
}

defineClass(205, 1, {}, Column$1);
_.update_0 = function update_0(value_0){
  this.this$01.fieldUpdater.update(this.val$index2, this.val$object3, value_0);
}
;
_.val$index2 = 0;
var Lcom_google_gwt_user_cellview_client_Column$1_2_classLit = createForClass('com.google.gwt.user.cellview.client', 'Column/1', 205);
function ColumnSortList(){
  this.infos = new ArrayList;
}

defineClass(97, 1, {97:1}, ColumnSortList);
_.equals_0 = function equals_5(obj){
  var other;
  if (obj === this) {
    return true;
  }
   else if (!instanceOf(obj, 97)) {
    return false;
  }
  other = castTo(obj, 97);
  return $equals_3(this.infos, other.infos);
}
;
_.hashCode_1 = function hashCode_7(){
  return 31 * hashCode_24(this.infos) + 13;
}
;
var Lcom_google_gwt_user_cellview_client_ColumnSortList_2_classLit = createForClass('com.google.gwt.user.cellview.client', 'ColumnSortList', 97);
function $buildRowImpl(this$static, rowValue, absRowIndex){
  var column, columnCount, context, curColumn, div, isEven, lastArg, lastArg0, td, tdClasses, tr, trClasses;
  isEven = absRowIndex % 2 == 0;
  trClasses = new StringBuilder_1(isEven?this$static.evenRowStyle:this$static.oddRowStyle);
  tr = $startRow(this$static);
  $className(tr, trClasses.string);
  columnCount = this$static.cellTable.columns.array.length;
  for (curColumn = 0; curColumn < columnCount; curColumn++) {
    column = $getColumn(this$static.cellTable, curColumn);
    tdClasses = new StringBuilder_1(this$static.cellStyle);
    $append_4(tdClasses, isEven?this$static.evenCellStyle:this$static.oddCellStyle);
    curColumn == 0 && $append_4(tdClasses, this$static.firstColumnStyle);
    curColumn == columnCount - 1 && $append_4(tdClasses, this$static.lastColumnStyle);
    context = new Cell$Context(absRowIndex, (lastArg0 = curColumn , lastArg0));
    td = $startTD(tr.delegate);
    $className(td, tdClasses.string);
    div = $startDiv(td.delegate);
    $endStyle($styleProperty((lastArg = div.delegate_0.stylesBuilder , $clinit_Style$OutlineStyle() , lastArg).delegate, new SafeStylesString('outline-style:none;')).delegate);
    $renderCell(this$static, div, context, column, rowValue);
    $end_0(div.delegate_0, 'div');
    $end_0(td.delegate_0, 'td');
  }
  $end_0(tr.delegate_0, 'tr');
}

function DefaultCellTableBuilder(cellTable){
  this.idToCellMap = new HashMap;
  this.cellToIdMap = new HashMap;
  this.cellTable = cellTable;
  this.evenRowStyle = 'GBG2FFLDPC';
  this.oddRowStyle = 'GBG2FFLDPD';
  this.cellStyle = 'GBG2FFLDOC';
  this.evenCellStyle = ' GBG2FFLDAD';
  this.oddCellStyle = ' GBG2FFLDAE';
  this.firstColumnStyle = ' GBG2FFLDBD';
  this.lastColumnStyle = ' GBG2FFLDLD';
}

defineClass(348, 347, {}, DefaultCellTableBuilder);
var Lcom_google_gwt_user_cellview_client_DefaultCellTableBuilder_2_classLit = createForClass('com.google.gwt.user.cellview.client', 'DefaultCellTableBuilder', 348);
function $appendExtraStyles(header){
  if (!header) {
    return;
  }
}

function $buildHeaderOrFooterImpl(this$static){
  var className, classesBuilder, column, columnCount, curColumn, hasHeader, header, i, isFooter, isSortable, isSorted, prevColspan, prevHeader, sortList, table, tr;
  table = this$static.table;
  isFooter = this$static.isFooter;
  columnCount = table.columns.array.length;
  if (columnCount == 0) {
    return false;
  }
  hasHeader = false;
  for (i = 0; i < columnCount; i++) {
    if (this$static.isFooter?$getFooter(this$static.table, i):$getHeader(this$static.table, i)) {
      hasHeader = true;
      break;
    }
  }
  if (!hasHeader) {
    return false;
  }
  sortList = table.sortList;
  sortList.infos.array.length == 0?null:throwClassCastExceptionUnlessNull($get_2(sortList.infos, 0));
  className = this$static.isFooter?'GBG2FFLDED':'GBG2FFLDFD';
  prevHeader = this$static.isFooter?$getFooter(this$static.table, 0):$getHeader(this$static.table, 0);
  column = $getColumn(this$static.table, 0);
  prevColspan = 1;
  isSortable = false;
  isSorted = false;
  classesBuilder = new StringBuilder_1(className);
  classesBuilder.string += ' ' + (isFooter?'GBG2FFLDCD':'GBG2FFLDDD');
  tr = $startRow_0(this$static);
  for (curColumn = 1; curColumn < columnCount; curColumn++) {
    header = this$static.isFooter?$getFooter(this$static.table, curColumn):$getHeader(this$static.table, curColumn);
    if (header != prevHeader) {
      $buildTableHeader(this$static, tr, column, prevHeader, isSortable, isSorted, classesBuilder, prevColspan, curColumn);
      prevHeader = header;
      prevColspan = 1;
      classesBuilder = new StringBuilder_1(className);
      isSortable = false;
      isSorted = false;
    }
     else {
      ++prevColspan;
    }
    column = ($checkColumnBounds(table, curColumn) , castTo($get_2(table.columns, curColumn), 18));
  }
  $append_4((classesBuilder.string += ' ' , classesBuilder), isFooter?'GBG2FFLDMD':'GBG2FFLDND');
  $buildTableHeader(this$static, tr, column, prevHeader, isSortable, isSorted, classesBuilder, prevColspan, curColumn);
  $end_0(tr.delegate_0, 'tr');
  return true;
}

function $buildTableHeader(this$static, tr, column, header, isSortable, isSorted, classesBuilder, prevColspan, curColumn){
  var context, lastArg, th, columnId;
  isSortable && (classesBuilder.string += ' GBG2FFLDDE' , classesBuilder);
  isSorted && (classesBuilder.string += ' GBG2FFLDFE' , classesBuilder);
  $appendExtraStyles(header);
  th = castTo($className($colSpan($startTH(tr.delegate), prevColspan), classesBuilder.string), 416);
  columnId = 'column-' + $createUniqueId($doc);
  $putStringValue(this$static.idToColumnMap, columnId, column);
  $attribute_0(th.delegate, '__gwt_column', columnId);
  if (header) {
    context = new Cell$Context(0, (lastArg = curColumn - prevColspan , lastArg));
    if (isSortable) {
      $attribute_0(th.delegate, 'role', 'button');
      $trustedAttribute(th.delegate, 'tabIndex', -1);
    }
    $renderSortableHeader(this$static, th, context, header, isSorted);
  }
  $end_0(th.delegate_0, 'th');
}

function DefaultHeaderOrFooterBuilder(table, isFooter){
  AbstractHeaderOrFooterBuilder.call(this, table, isFooter);
}

defineClass(161, 349, {}, DefaultHeaderOrFooterBuilder);
var Lcom_google_gwt_user_cellview_client_DefaultHeaderOrFooterBuilder_2_classLit = createForClass('com.google.gwt.user.cellview.client', 'DefaultHeaderOrFooterBuilder', 161);
function $addCellPreviewHandler_0(this$static, handler){
  return $addHandler_1(this$static.view, handler, (!TYPE_7 && (TYPE_7 = new GwtEvent$Type) , TYPE_7));
}

function $calculateModifiedRanges(modifiedRows, pageStart, pageEnd){
  var diff, i, index_0, maxDiff, rangeEnd0, rangeEnd1, rangeLength0, rangeLength1, rangeStart0, rangeStart1, toRet;
  sortJsArrayInteger(modifiedRows);
  rangeStart0 = -1;
  rangeEnd0 = -1;
  rangeStart1 = -1;
  rangeEnd1 = -1;
  maxDiff = 0;
  for (i = 0; i < modifiedRows.length; i++) {
    index_0 = modifiedRows[i];
    if (index_0 < pageStart || index_0 >= pageEnd) {
      continue;
    }
     else if (rangeStart0 == -1) {
      rangeStart0 = index_0;
      rangeEnd0 = index_0;
    }
     else if (rangeStart1 == -1) {
      maxDiff = index_0 - rangeEnd0;
      rangeStart1 = index_0;
      rangeEnd1 = index_0;
    }
     else {
      diff = index_0 - rangeEnd1;
      if (diff > maxDiff) {
        rangeEnd0 = rangeEnd1;
        rangeStart1 = index_0;
        rangeEnd1 = index_0;
        maxDiff = diff;
      }
       else {
        rangeEnd1 = index_0;
      }
    }
  }
  rangeEnd0 += 1;
  rangeEnd1 += 1;
  if (rangeStart1 == rangeEnd0) {
    rangeEnd0 = rangeEnd1;
    rangeStart1 = -1;
    rangeEnd1 = -1;
  }
  toRet = new ArrayList;
  if (rangeStart0 != -1) {
    rangeLength0 = rangeEnd0 - rangeStart0;
    $add_6(toRet, new Range_0(rangeStart0, rangeLength0));
  }
  if (rangeStart1 != -1) {
    rangeLength1 = rangeEnd1 - rangeStart1;
    $add_6(toRet, new Range_0(rangeStart1, rangeLength1));
  }
  return toRet;
}

function $ensurePendingState(this$static){
  !this$static.pendingState && (this$static.pendingState = new HasDataPresenter$PendingState(this$static.state));
  this$static.pendingStateCommand = new HasDataPresenter$2(this$static);
  $scheduleFinally_0(this$static.pendingStateCommand);
  return this$static.pendingState;
}

function $findIndexOfBestMatch(state, value_0, initialIndex){
  var bestMatchDiff, bestMatchIndex, curKey, curValue, diff, i, key, rowDataCount;
  key = value_0;
  if (key == null) {
    return -1;
  }
  bestMatchIndex = -1;
  bestMatchDiff = $intern_0;
  rowDataCount = state.rowData.array.length;
  for (i = 0; i < rowDataCount; i++) {
    curValue = $get_2(state.rowData, i);
    curKey = curValue;
    if (equals_Ljava_lang_Object__Z__devirtual$(key, curKey)) {
      diff = $wnd.Math.abs(initialIndex - i);
      if (diff < bestMatchDiff) {
        bestMatchIndex = i;
        bestMatchDiff = diff;
      }
    }
  }
  return bestMatchIndex;
}

function $getCurrentState(this$static){
  return !this$static.pendingState?this$static.state:this$static.pendingState;
}

function $getKeyboardSelectedRow(this$static){
  return (!this$static.pendingState?this$static.state:this$static.pendingState).keyboardSelectedRow;
}

function $getRowCount(this$static){
  return (!this$static.pendingState?this$static.state:this$static.pendingState).rowCount;
}

function $getVisibleItem(this$static, indexOnPage){
  return $getRowDataValue(!this$static.pendingState?this$static.state:this$static.pendingState, indexOnPage);
}

function $getVisibleItemCount(this$static){
  return (!this$static.pendingState?this$static.state:this$static.pendingState).rowData.array.length;
}

function $getVisibleItems(this$static){
  return $getRowDataValues(!this$static.pendingState?this$static.state:this$static.pendingState);
}

function $getVisibleRange(this$static){
  return new Range_0((!this$static.pendingState?this$static.state:this$static.pendingState).pageStart, (!this$static.pendingState?this$static.state:this$static.pendingState).pageSize);
}

function $isEmpty(this$static){
  return (!this$static.pendingState?this$static.state:this$static.pendingState).rowCountIsExact && (!this$static.pendingState?this$static.state:this$static.pendingState).rowCount == 0;
}

function $resolvePendingState(this$static, modifiedRows){
  var absStart, bestMatchIndex, e, i, keyboardRowChanged, length_0, modifiedRanges, newSelectedRow, newState, newlySelectedRows, oldPageSize, oldPageStart, oldRowDataCount, oldSelectedRow, oldState, pageEnd, pageSize, pageStart, range, range$iterator, range0, range1, redrawRequired, relStart, replaceDiff, replaceValues, replacedEmptyRange, replacedRange, replacedRange$iterator, rowDataCount, start_0, wasSelected, cacheSize, curPageSize;
  this$static.pendingStateCommand = null;
  if (this$static.isResolvingState) {
    return false;
  }
  this$static.isResolvingState = true;
  if (!this$static.pendingState) {
    this$static.isResolvingState = false;
    this$static.pendingStateLoop = 0;
    return false;
  }
  ++this$static.pendingStateLoop;
  if (this$static.pendingStateLoop > 10) {
    this$static.isResolvingState = false;
    this$static.pendingStateLoop = 0;
    throw toJs(new IllegalStateException_0('A possible infinite loop has been detected in a Cell Widget. This usually happens when your SelectionModel triggers a SelectionChangeEvent when SelectionModel.isSelection() is called, which causes the table to redraw continuously.'));
  }
  oldState = this$static.state;
  newState = this$static.pendingState;
  this$static.state = this$static.pendingState;
  this$static.pendingState = null;
  !modifiedRows && (modifiedRows = []);
  pageStart = newState.pageStart;
  pageSize = newState.pageSize;
  pageEnd = pageStart + pageSize;
  rowDataCount = newState.rowData.array.length;
  newState.keyboardSelectedRow = $wnd.Math.max(0, $wnd.Math.min(newState.keyboardSelectedRow, rowDataCount - 1));
  if (newState.keyboardSelectedRowChanged) {
    newState.keyboardSelectedRowValue = rowDataCount > 0?$getRowDataValue(newState, newState.keyboardSelectedRow):null;
  }
   else if (newState.keyboardSelectedRowValue != null) {
    bestMatchIndex = $findIndexOfBestMatch(newState, newState.keyboardSelectedRowValue, newState.keyboardSelectedRow);
    if (bestMatchIndex >= 0) {
      newState.keyboardSelectedRow = bestMatchIndex;
      newState.keyboardSelectedRowValue = rowDataCount > 0?$getRowDataValue(newState, newState.keyboardSelectedRow):null;
    }
     else {
      newState.keyboardSelectedRow = 0;
      newState.keyboardSelectedRowValue = null;
    }
  }
  keyboardRowChanged = newState.keyboardSelectedRowChanged || oldState.keyboardSelectedRow != newState.keyboardSelectedRow || oldState.keyboardSelectedRowValue == null && newState.keyboardSelectedRowValue != null;
  newlySelectedRows = new HashSet;
  try {
    for (i = pageStart; i < pageStart + rowDataCount; i++) {
      $get_2(newState.rowData, i - pageStart);
      wasSelected = $contains_0(oldState.selectedRows, valueOf_3(i));
      wasSelected && (modifiedRows[modifiedRows.length] = i , undefined);
    }
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 7)) {
      e = $e0;
      this$static.isResolvingState = false;
      this$static.pendingStateLoop = 0;
      throw toJs(e);
    }
     else 
      throw toJs($e0);
  }
  replacedEmptyRange = false;
  for (replacedRange$iterator = new ArrayList$1(newState.replacedRanges); replacedRange$iterator.i < replacedRange$iterator.this$01.array.length;) {
    replacedRange = castTo($next_4(replacedRange$iterator), 36);
    start_0 = replacedRange.start_0;
    length_0 = replacedRange.length_0;
    length_0 == 0 && (replacedEmptyRange = true);
    for (i = start_0; i < start_0 + length_0; i++) {
      modifiedRows[modifiedRows.length] = i;
    }
  }
  if (modifiedRows.length > 0 && keyboardRowChanged) {
    $push(modifiedRows, oldState.keyboardSelectedRow);
    $push(modifiedRows, newState.keyboardSelectedRow);
  }
  if (this$static.pendingState) {
    this$static.isResolvingState = false;
    this$static.pendingState.selectedValue = newState.selectedValue;
    $addAll(this$static.pendingState.selectedRows, newlySelectedRows);
    keyboardRowChanged && (this$static.pendingState.keyboardSelectedRowChanged = true);
    newState.keyboardStealFocus && (this$static.pendingState.keyboardStealFocus = true);
    $push(modifiedRows, oldState.keyboardSelectedRow);
    $push(modifiedRows, newState.keyboardSelectedRow);
    if ($resolvePendingState(this$static, modifiedRows)) {
      return true;
    }
  }
  modifiedRanges = $calculateModifiedRanges(modifiedRows, pageStart, pageEnd);
  range0 = modifiedRanges.array.length > 0?(checkCriticalElementIndex(0, modifiedRanges.array.length) , castTo(modifiedRanges.array[0], 36)):null;
  range1 = modifiedRanges.array.length > 1?(checkCriticalElementIndex(1, modifiedRanges.array.length) , castTo(modifiedRanges.array[1], 36)):null;
  replaceDiff = 0;
  for (range$iterator = new ArrayList$1(modifiedRanges); range$iterator.i < range$iterator.this$01.array.length;) {
    range = castTo($next_4(range$iterator), 36);
    replaceDiff += range.length_0;
  }
  oldPageStart = oldState.pageStart;
  oldPageSize = oldState.pageSize;
  oldRowDataCount = oldState.rowData.array.length;
  redrawRequired = newState.redrawRequired;
  pageStart != oldPageStart?(redrawRequired = true):rowDataCount < oldRowDataCount?(redrawRequired = true):!range1 && !!range0 && range0.start_0 == pageStart && (replaceDiff >= oldRowDataCount || replaceDiff > oldPageSize)?(redrawRequired = true):replaceDiff >= 5 && replaceDiff > 0.3 * oldRowDataCount?(redrawRequired = true):replacedEmptyRange && oldRowDataCount == 0 && (redrawRequired = true);
  cacheSize = (!this$static.pendingState?this$static.state:this$static.pendingState).rowData.array.length;
  curPageSize = (!this$static.pendingState?this$static.state:this$static.pendingState).rowCountIsExact?$wnd.Math.min((!this$static.pendingState?this$static.state:this$static.pendingState).pageSize, (!this$static.pendingState?this$static.state:this$static.pendingState).rowCount - (!this$static.pendingState?this$static.state:this$static.pendingState).pageStart):(!this$static.pendingState?this$static.state:this$static.pendingState).pageSize;
  cacheSize >= curPageSize?$setLoadingState(this$static.view, ($clinit_LoadingStateChangeEvent$LoadingState() , LOADED)):cacheSize == 0?$setLoadingState(this$static.view, ($clinit_LoadingStateChangeEvent$LoadingState() , LOADING)):$setLoadingState(this$static.view, ($clinit_LoadingStateChangeEvent$LoadingState() , PARTIALLY_LOADED));
  try {
    if (redrawRequired) {
      new SafeHtmlBuilder;
      $replaceAllChildren_0(this$static.view, newState.rowData, newState.keyboardStealFocus);
      $resetFocus(this$static.view);
    }
     else if (range0) {
      absStart = range0.start_0;
      relStart = absStart - pageStart;
      new SafeHtmlBuilder;
      replaceValues = new AbstractList$SubList(newState.rowData, relStart, relStart + range0.length_0);
      $replaceChildren_1(this$static.view, replaceValues, relStart, newState.keyboardStealFocus);
      if (range1) {
        absStart = range1.start_0;
        relStart = absStart - pageStart;
        new SafeHtmlBuilder;
        replaceValues = new AbstractList$SubList(newState.rowData, relStart, relStart + range1.length_0);
        $replaceChildren_1(this$static.view, replaceValues, relStart, newState.keyboardStealFocus);
      }
      $resetFocus(this$static.view);
    }
     else if (keyboardRowChanged) {
      oldSelectedRow = oldState.keyboardSelectedRow;
      oldSelectedRow >= 0 && oldSelectedRow < rowDataCount && $setKeyboardSelected_0(this$static.view, oldSelectedRow, false, false);
      newSelectedRow = newState.keyboardSelectedRow;
      newSelectedRow >= 0 && newSelectedRow < rowDataCount && $setKeyboardSelected_0(this$static.view, newSelectedRow, true, newState.keyboardStealFocus);
    }
  }
   catch ($e1) {
    $e1 = toJava($e1);
    if (instanceOf($e1, 67)) {
      e = $e1;
      throw toJs(new RuntimeException_2(e));
    }
     else 
      throw toJs($e1);
  }
   finally {
    this$static.isResolvingState = false;
  }
  $resolvePendingState(this$static, null);
  return true;
}

function $scheduleFinally_0(command){
  $scheduleFinally(($clinit_SchedulerImpl() , INSTANCE), command);
}

function $setKeyboardSelectedRow_2(this$static, index_0, stealFocus, forceUpdate){
  var absIndex, newPageSize, newPageStart, pageSize, pageStart, pending, rowCount, shift_0;
  this$static.keyboardPagingPolicy.isLimitedToRange && (index_0 = $wnd.Math.max(0, $wnd.Math.min(index_0, (!this$static.pendingState?this$static.state:this$static.pendingState).rowData.array.length - 1)));
  $ensurePendingState(this$static).viewTouched = true;
  if (!forceUpdate && (!this$static.pendingState?this$static.state:this$static.pendingState).keyboardSelectedRow == index_0 && (!this$static.pendingState?this$static.state:this$static.pendingState).keyboardSelectedRowValue != null) {
    return;
  }
  pageStart = (!this$static.pendingState?this$static.state:this$static.pendingState).pageStart;
  pageSize = (!this$static.pendingState?this$static.state:this$static.pendingState).pageSize;
  rowCount = (!this$static.pendingState?this$static.state:this$static.pendingState).rowCount;
  absIndex = pageStart + index_0;
  absIndex >= rowCount && (!this$static.pendingState?this$static.state:this$static.pendingState).rowCountIsExact && (absIndex = rowCount - 1);
  index_0 = $wnd.Math.max(0, absIndex) - pageStart;
  this$static.keyboardPagingPolicy.isLimitedToRange && (index_0 = $wnd.Math.max(0, $wnd.Math.min(index_0, pageSize - 1)));
  newPageStart = pageStart;
  newPageSize = pageSize;
  pending = $ensurePendingState(this$static);
  pending.keyboardSelectedRow = 0;
  pending.keyboardSelectedRowValue = null;
  pending.keyboardSelectedRowChanged = true;
  if (index_0 >= 0 && index_0 < pageSize) {
    pending.keyboardSelectedRow = index_0;
    pending.keyboardSelectedRowValue = index_0 < pending.rowData.array.length?$getRowDataValue($ensurePendingState(this$static), index_0):null;
    pending.keyboardStealFocus = stealFocus;
    return;
  }
   else if (($clinit_HasKeyboardPagingPolicy$KeyboardPagingPolicy() , CHANGE_PAGE) == this$static.keyboardPagingPolicy) {
    while (index_0 < 0) {
      shift_0 = $wnd.Math.min(pageSize, newPageStart);
      newPageStart -= shift_0;
      index_0 += shift_0;
    }
    while (index_0 >= pageSize) {
      newPageStart += pageSize;
      index_0 -= pageSize;
    }
  }
   else if (INCREASE_RANGE == this$static.keyboardPagingPolicy) {
    while (index_0 < 0) {
      shift_0 = $wnd.Math.min(30, newPageStart);
      newPageSize += shift_0;
      newPageStart -= shift_0;
      index_0 += shift_0;
    }
    while (index_0 >= newPageSize) {
      newPageSize += 30;
    }
    if ((!this$static.pendingState?this$static.state:this$static.pendingState).rowCountIsExact) {
      newPageSize = $wnd.Math.min(newPageSize, rowCount - newPageStart);
      index_0 >= rowCount && (index_0 = rowCount - 1);
    }
  }
  if (newPageStart != pageStart || newPageSize != pageSize) {
    pending.keyboardSelectedRow = index_0;
    $setVisibleRange_0(this$static, new Range_0(newPageStart, newPageSize), false);
  }
}

function $setRowCount_0(this$static, count, isExact){
  if (count == (!this$static.pendingState?this$static.state:this$static.pendingState).rowCount && isExact == (!this$static.pendingState?this$static.state:this$static.pendingState).rowCountIsExact) {
    return;
  }
  $ensurePendingState(this$static).rowCount = count;
  $ensurePendingState(this$static).rowCountIsExact = isExact;
  $updateCachedData(this$static);
}

function $setRowData_0(this$static, values){
  var boundedEnd, boundedStart, cacheOffset, dataIndex, i, i0, pageEnd, pageStart, pending, value_0, valuesEnd, valuesLength;
  valuesLength = values.size_1();
  valuesEnd = valuesLength;
  pageStart = (!this$static.pendingState?this$static.state:this$static.pendingState).pageStart;
  pageEnd = (!this$static.pendingState?this$static.state:this$static.pendingState).pageStart + (!this$static.pendingState?this$static.state:this$static.pendingState).pageSize;
  boundedStart = $wnd.Math.max(0, pageStart);
  boundedEnd = $wnd.Math.min(valuesEnd, pageEnd);
  if (0 != pageStart && boundedStart >= boundedEnd) {
    return;
  }
  pending = $ensurePendingState(this$static);
  cacheOffset = $wnd.Math.max(0, boundedStart - pageStart - (!this$static.pendingState?this$static.state:this$static.pendingState).rowData.array.length);
  for (i0 = 0; i0 < cacheOffset; i0++) {
    $add_6(pending.rowData, null);
  }
  for (i = boundedStart; i < boundedEnd; i++) {
    value_0 = values.get_1(i);
    dataIndex = i - pageStart;
    dataIndex < (!this$static.pendingState?this$static.state:this$static.pendingState).rowData.array.length?$set(pending.rowData, dataIndex, value_0):$add_6(pending.rowData, value_0);
  }
  $add_6(pending.replacedRanges, new Range_0(boundedStart - cacheOffset, boundedEnd - (boundedStart - cacheOffset)));
  valuesEnd > (!this$static.pendingState?this$static.state:this$static.pendingState).rowCount && $setRowCount_0(this$static, valuesEnd, (!this$static.pendingState?this$static.state:this$static.pendingState).rowCountIsExact);
}

function $setVisibleRange_0(this$static, range, clearData){
  var decrease, i, increase, length_0, pageSize, pageSizeChanged, pageStart, pageStartChanged, pending, start_0;
  start_0 = range.start_0;
  length_0 = range.length_0;
  if (start_0 < 0) {
    throw toJs(new IllegalArgumentException_0('Range start cannot be less than 0'));
  }
  if (length_0 < 0) {
    throw toJs(new IllegalArgumentException_0('Range length cannot be less than 0'));
  }
  pageStart = (!this$static.pendingState?this$static.state:this$static.pendingState).pageStart;
  pageSize = (!this$static.pendingState?this$static.state:this$static.pendingState).pageSize;
  pageStartChanged = pageStart != start_0;
  if (pageStartChanged) {
    pending = $ensurePendingState(this$static);
    if (!clearData) {
      if (start_0 > pageStart) {
        increase = start_0 - pageStart;
        if ((!this$static.pendingState?this$static.state:this$static.pendingState).rowData.array.length > increase) {
          for (i = 0; i < increase; i++) {
            $remove_9(pending.rowData, 0);
          }
        }
         else {
          pending.rowData.array.length = 0;
        }
      }
       else {
        decrease = pageStart - start_0;
        if ((!this$static.pendingState?this$static.state:this$static.pendingState).rowData.array.length > 0 && decrease < pageSize) {
          for (i = 0; i < decrease; i++) {
            $add_5(pending.rowData, 0, null);
          }
          $add_6(pending.replacedRanges, new Range_0(start_0, start_0 + decrease - start_0));
        }
         else {
          pending.rowData.array.length = 0;
        }
      }
    }
    pending.pageStart = start_0;
  }
  pageSizeChanged = pageSize != length_0;
  pageSizeChanged && ($ensurePendingState(this$static).pageSize = length_0);
  clearData && ($ensurePendingState(this$static).rowData.array.length = 0);
  $updateCachedData(this$static);
  (pageStartChanged || pageSizeChanged) && new Range_0((!this$static.pendingState?this$static.state:this$static.pendingState).pageStart, (!this$static.pendingState?this$static.state:this$static.pendingState).pageSize);
}

function $updateCachedData(this$static){
  var expectedLastIndex, lastIndex, pageStart;
  pageStart = (!this$static.pendingState?this$static.state:this$static.pendingState).pageStart;
  expectedLastIndex = $wnd.Math.max(0, $wnd.Math.min((!this$static.pendingState?this$static.state:this$static.pendingState).pageSize, (!this$static.pendingState?this$static.state:this$static.pendingState).rowCount - pageStart));
  lastIndex = (!this$static.pendingState?this$static.state:this$static.pendingState).rowData.array.length - 1;
  while (lastIndex >= expectedLastIndex) {
    $remove_9($ensurePendingState(this$static).rowData, lastIndex);
    --lastIndex;
  }
}

function HasDataPresenter(view, pageSize){
  this.keyboardPagingPolicy = ($clinit_HasKeyboardPagingPolicy$KeyboardPagingPolicy() , CHANGE_PAGE);
  this.view = view;
  this.state = new HasDataPresenter$DefaultState(pageSize);
}

function sortJsArrayInteger(array){
  array.sort(function(x_0, y_0){
    return x_0 - y_0;
  }
  );
}

defineClass(226, 1, {12:1}, HasDataPresenter);
_.fireEvent = function fireEvent_1(event_0){
  throw toJs(new UnsupportedOperationException);
}
;
_.isResolvingState = false;
_.pendingStateLoop = 0;
var Lcom_google_gwt_user_cellview_client_HasDataPresenter_2_classLit = createForClass('com.google.gwt.user.cellview.client', 'HasDataPresenter', 226);
function HasDataPresenter$2(this$0){
  this.this$01 = this$0;
}

defineClass(228, 1, {}, HasDataPresenter$2);
_.execute_1 = function execute_6(){
  this.this$01.pendingStateCommand == this && $resolvePendingState(this.this$01, null);
}
;
var Lcom_google_gwt_user_cellview_client_HasDataPresenter$2_2_classLit = createForClass('com.google.gwt.user.cellview.client', 'HasDataPresenter/2', 228);
function $getRowDataValue(this$static, index_0){
  return $get_2(this$static.rowData, index_0);
}

function $getRowDataValues(this$static){
  return $clinit_Collections() , new Collections$UnmodifiableRandomAccessList(this$static.rowData);
}

function HasDataPresenter$DefaultState(pageSize){
  this.rowData = new ArrayList;
  this.selectedRows = new HashSet;
  this.pageSize = pageSize;
}

defineClass(141, 1, {}, HasDataPresenter$DefaultState);
_.keyboardSelectedRow = 0;
_.keyboardSelectedRowValue = null;
_.pageSize = 0;
_.pageStart = 0;
_.rowCount = 0;
_.rowCountIsExact = false;
_.selectedValue = null;
_.viewTouched = false;
var Lcom_google_gwt_user_cellview_client_HasDataPresenter$DefaultState_2_classLit = createForClass('com.google.gwt.user.cellview.client', 'HasDataPresenter/DefaultState', 141);
function HasDataPresenter$PendingState(state){
  var i, rowDataSize;
  HasDataPresenter$DefaultState.call(this, state.pageSize);
  this.replacedRanges = new ArrayList;
  this.keyboardSelectedRow = state.keyboardSelectedRow;
  this.keyboardSelectedRowValue = state.keyboardSelectedRowValue;
  this.pageSize = state.pageSize;
  this.pageStart = state.pageStart;
  this.rowCount = state.rowCount;
  this.rowCountIsExact = state.rowCountIsExact;
  this.selectedValue = state.selectedValue;
  this.viewTouched = state.viewTouched;
  rowDataSize = state.rowData.array.length;
  for (i = 0; i < rowDataSize; i++) {
    $add_6(this.rowData, $get_2(state.rowData, i));
  }
}

defineClass(227, 141, {}, HasDataPresenter$PendingState);
_.keyboardSelectedRowChanged = false;
_.keyboardStealFocus = false;
_.redrawRequired = false;
var Lcom_google_gwt_user_cellview_client_HasDataPresenter$PendingState_2_classLit = createForClass('com.google.gwt.user.cellview.client', 'HasDataPresenter/PendingState', 227);
function $clinit_HasKeyboardPagingPolicy$KeyboardPagingPolicy(){
  $clinit_HasKeyboardPagingPolicy$KeyboardPagingPolicy = emptyMethod;
  CURRENT_PAGE = new HasKeyboardPagingPolicy$KeyboardPagingPolicy('CURRENT_PAGE', 0, true);
  CHANGE_PAGE = new HasKeyboardPagingPolicy$KeyboardPagingPolicy('CHANGE_PAGE', 1, false);
  INCREASE_RANGE = new HasKeyboardPagingPolicy$KeyboardPagingPolicy('INCREASE_RANGE', 2, false);
}

function HasKeyboardPagingPolicy$KeyboardPagingPolicy(enum$name, enum$ordinal, isLimitedToRange){
  Enum.call(this, enum$name, enum$ordinal);
  this.isLimitedToRange = isLimitedToRange;
}

function values_6(){
  $clinit_HasKeyboardPagingPolicy$KeyboardPagingPolicy();
  return stampJavaTypeInfo(getClassLiteralForArray(Lcom_google_gwt_user_cellview_client_HasKeyboardPagingPolicy$KeyboardPagingPolicy_2_classLit, 1), $intern_2, 84, 0, [CURRENT_PAGE, CHANGE_PAGE, INCREASE_RANGE]);
}

defineClass(84, 4, {84:1, 3:1, 5:1, 4:1}, HasKeyboardPagingPolicy$KeyboardPagingPolicy);
_.isLimitedToRange = false;
var CHANGE_PAGE, CURRENT_PAGE, INCREASE_RANGE;
var Lcom_google_gwt_user_cellview_client_HasKeyboardPagingPolicy$KeyboardPagingPolicy_2_classLit = createForEnum('com.google.gwt.user.cellview.client', 'HasKeyboardPagingPolicy/KeyboardPagingPolicy', 84, Ljava_lang_Enum_2_classLit, values_6);
function Header(cell){
  this.cell = cell;
}

defineClass(78, 1, {78:1});
var Lcom_google_gwt_user_cellview_client_Header_2_classLit = createForClass('com.google.gwt.user.cellview.client', 'Header', 78);
function $clinit_LoadingStateChangeEvent(){
  $clinit_LoadingStateChangeEvent = emptyMethod;
  TYPE_5 = new GwtEvent$Type;
}

function LoadingStateChangeEvent(){
  $clinit_LoadingStateChangeEvent();
}

defineClass(339, 439, {}, LoadingStateChangeEvent);
_.dispatch = function dispatch_5(handler){
  throwClassCastExceptionUnlessNull(handler);
  null.$_nullMethod();
}
;
_.getAssociatedType_0 = function getAssociatedType_17(){
  return TYPE_5;
}
;
_.getAssociatedType = function getAssociatedType_16(){
  return TYPE_5;
}
;
var TYPE_5;
var Lcom_google_gwt_user_cellview_client_LoadingStateChangeEvent_2_classLit = createForClass('com.google.gwt.user.cellview.client', 'LoadingStateChangeEvent', 339);
function $clinit_LoadingStateChangeEvent$LoadingState(){
  $clinit_LoadingStateChangeEvent$LoadingState = emptyMethod;
  LOADING = new LoadingStateChangeEvent$DefaultLoadingState;
  PARTIALLY_LOADED = new LoadingStateChangeEvent$DefaultLoadingState;
  LOADED = new LoadingStateChangeEvent$DefaultLoadingState;
}

var LOADED, LOADING, PARTIALLY_LOADED;
function LoadingStateChangeEvent$DefaultLoadingState(){
}

defineClass(118, 1, {}, LoadingStateChangeEvent$DefaultLoadingState);
var Lcom_google_gwt_user_cellview_client_LoadingStateChangeEvent$DefaultLoadingState_2_classLit = createForClass('com.google.gwt.user.cellview.client', 'LoadingStateChangeEvent/DefaultLoadingState', 118);
function TextHeader(text_0){
  Header.call(this, new TextCell);
  this.text_0 = text_0;
}

defineClass(329, 78, {78:1}, TextHeader);
var Lcom_google_gwt_user_cellview_client_TextHeader_2_classLit = createForClass('com.google.gwt.user.cellview.client', 'TextHeader', 329);
function $clinit_DOM(){
  $clinit_DOM = emptyMethod;
  $clinit_DOMImplStandard();
}

function dispatchEvent_0(evt, elem, listener){
  $clinit_DOM();
  var prevCurrentEvent;
  prevCurrentEvent = currentEvent;
  currentEvent = evt;
  elem == sCaptureElem && $eventGetTypeInt(($clinit_DOMImpl() , evt).type) == 8192 && (sCaptureElem = null);
  listener.onBrowserEvent_0(evt);
  currentEvent = prevCurrentEvent;
}

function getParent(elem){
  $clinit_DOM();
  return $getParentElement_0(($clinit_DOMImpl() , elem));
}

function insertChild(parent_0, child, index_0){
  $clinit_DOM();
  $insertChild(parent_0, resolve(child), index_0);
}

function isPotential(o){
  $clinit_DOM();
  try {
    return !!o && !!o.__gwt_resolve;
  }
   catch (e) {
    return false;
  }
}

function resolve(maybePotential){
  $clinit_DOM();
  return maybePotential.__gwt_resolve?maybePotential.__gwt_resolve():maybePotential;
}

function sinkBitlessEvent(elem, eventTypeName){
  var dispatchMap, dispatcher;
  $clinit_DOM();
  $maybeInitializeEventSystem();
  dispatchMap = bitlessEventDispatchers;
  dispatcher = dispatchMap[eventTypeName] || dispatchMap['_default_'];
  elem.addEventListener(eventTypeName, dispatcher, false);
}

function sinkEvents(elem, eventBits){
  $clinit_DOM();
  $maybeInitializeEventSystem();
  $sinkEventsImpl(elem, eventBits);
}

var currentEvent = null, sCaptureElem;
function $onModuleLoad(){
  var allowedModes, currentMode, i;
  currentMode = $doc.compatMode;
  allowedModes = stampJavaTypeInfo(getClassLiteralForArray(Ljava_lang_String_2_classLit, 1), $intern_2, 2, 6, ['CSS1Compat']);
  for (i = 0; i < allowedModes.length; i++) {
    if ($equals_1(allowedModes[i], currentMode)) {
      return;
    }
  }
  allowedModes.length == 1 && $equals_1('CSS1Compat', allowedModes[0]) && $equals_1('BackCompat', currentMode)?"GWT no longer supports Quirks Mode (document.compatMode=' BackCompat').<br>Make sure your application's host HTML page has a Standards Mode (document.compatMode=' CSS1Compat') doctype,<br>e.g. by using &lt;!doctype html&gt; at the start of your application's HTML page.<br><br>To continue using this unsupported rendering mode and risk layout problems, suppress this message by adding<br>the following line to your*.gwt.xml module file:<br>&nbsp;&nbsp;&lt;extend-configuration-property name=\"document.compatMode\" value=\"" + currentMode + '"/&gt;':"Your *.gwt.xml module configuration prohibits the use of the current document rendering mode (document.compatMode=' " + currentMode + "').<br>Modify your application's host HTML page doctype, or update your custom " + "'document.compatMode' configuration property settings.";
}

function getTypeInt(typeName){
  return $eventGetTypeInt(($clinit_DOM() , typeName));
}

function sinkEvents_0(elem){
  $clinit_DOM();
  $maybeInitializeEventSystem();
  $sinkEventsImpl(elem, 32768);
}

function addCloseHandler(handler){
  maybeInitializeCloseHandlers();
  return addHandler(TYPE_1?TYPE_1:(TYPE_1 = new GwtEvent$Type), handler);
}

function addHandler(type_0, handler){
  return $addHandler((!handlers_0 && (handlers_0 = new Window$WindowHandlers) , handlers_0), type_0, handler);
}

function alert_0(msg){
  $wnd.alert(msg);
}

function maybeInitializeCloseHandlers(){
  if (!closeHandlersInitialized) {
    $initWindowCloseHandler();
    closeHandlersInitialized = true;
  }
}

function onClosing(){
  var event_0;
  if (closeHandlersInitialized) {
    event_0 = new Window$ClosingEvent;
    !!handlers_0 && $fireEvent(handlers_0, event_0);
    return null;
  }
  return null;
}

var closeHandlersInitialized = false, handlers_0;
function $clinit_Window$ClosingEvent(){
  $clinit_Window$ClosingEvent = emptyMethod;
  TYPE_6 = new GwtEvent$Type;
}

function Window$ClosingEvent(){
  $clinit_Window$ClosingEvent();
}

defineClass(280, 439, {}, Window$ClosingEvent);
_.dispatch = function dispatch_6(handler){
  throwClassCastExceptionUnlessNull(handler);
  null.$_nullMethod();
}
;
_.getAssociatedType_0 = function getAssociatedType_19(){
  return TYPE_6;
}
;
_.getAssociatedType = function getAssociatedType_18(){
  return TYPE_6;
}
;
var TYPE_6;
var Lcom_google_gwt_user_client_Window$ClosingEvent_2_classLit = createForClass('com.google.gwt.user.client', 'Window/ClosingEvent', 280);
function Window$WindowHandlers(){
  HandlerManager.call(this, null);
}

defineClass(143, 98, {12:1}, Window$WindowHandlers);
var Lcom_google_gwt_user_client_Window$WindowHandlers_2_classLit = createForClass('com.google.gwt.user.client', 'Window/WindowHandlers', 143);
function $eventGetTypeInt(eventType){
  switch (eventType) {
    case 'blur':
      return 4096;
    case 'change':
      return 1024;
    case 'click':
      return 1;
    case 'dblclick':
      return 2;
    case 'focus':
      return 2048;
    case 'keydown':
      return 128;
    case 'keypress':
      return 256;
    case 'keyup':
      return 512;
    case 'load':
      return 32768;
    case 'losecapture':
      return 8192;
    case 'mousedown':
      return 4;
    case 'mousemove':
      return 64;
    case 'mouseout':
      return 32;
    case 'mouseover':
      return 16;
    case 'mouseup':
      return 8;
    case 'scroll':
      return 16384;
    case 'error':
      return 65536;
    case 'DOMMouseScroll':
    case 'mousewheel':
      return 131072;
    case 'contextmenu':
      return 262144;
    case 'paste':
      return $intern_14;
    case 'touchstart':
      return 1048576;
    case 'touchmove':
      return 2097152;
    case 'touchend':
      return $intern_15;
    case 'touchcancel':
      return 8388608;
    case 'gesturestart':
      return $intern_24;
    case 'gesturechange':
      return $intern_25;
    case 'gestureend':
      return $intern_26;
    default:return -1;
  }
}

function $maybeInitializeEventSystem(){
  if (!eventSystemIsInitialized) {
    $initEventSystem_0();
    eventSystemIsInitialized = true;
  }
}

function getEventListener(elem){
  var maybeListener = elem.__listener;
  return !instanceOfJso(maybeListener) && instanceOf(maybeListener, 14)?maybeListener:null;
}

function setEventListener(elem, listener){
  elem.__listener = listener;
}

var eventSystemIsInitialized = false;
function $clinit_DOMImplStandard(){
  $clinit_DOMImplStandard = emptyMethod;
  bitlessEventDispatchers = {_default_:dispatchEvent_2, dragenter:dispatchDragEvent, dragover:dispatchDragEvent};
  captureEventDispatchers = {click:dispatchCapturedMouseEvent, dblclick:dispatchCapturedMouseEvent, mousedown:dispatchCapturedMouseEvent, mouseup:dispatchCapturedMouseEvent, mousemove:dispatchCapturedMouseEvent, mouseover:dispatchCapturedMouseEvent, mouseout:dispatchCapturedMouseEvent, mousewheel:dispatchCapturedMouseEvent, keydown:dispatchCapturedEvent, keyup:dispatchCapturedEvent, keypress:dispatchCapturedEvent, touchstart:dispatchCapturedMouseEvent, touchend:dispatchCapturedMouseEvent, touchmove:dispatchCapturedMouseEvent, touchcancel:dispatchCapturedMouseEvent, gesturestart:dispatchCapturedMouseEvent, gestureend:dispatchCapturedMouseEvent, gesturechange:dispatchCapturedMouseEvent};
}

function $getChildIndex(parent_0, toFind){
  var count = 0, child = parent_0.firstChild;
  while (child) {
    if (child === toFind) {
      return count;
    }
    child.nodeType == 1 && ++count;
    child = child.nextSibling;
  }
  return -1;
}

function $initEventSystem_0(){
  dispatchEvent_1 = $entry(dispatchEvent_2);
  dispatchUnhandledEvent = $entry(dispatchUnhandledEvent_0);
  var foreach = foreach_0;
  var bitlessEvents = bitlessEventDispatchers;
  foreach(bitlessEvents, function(e, fn){
    bitlessEvents[e] = $entry(fn);
  }
  );
  var captureEvents_0 = captureEventDispatchers;
  foreach(captureEvents_0, function(e, fn){
    captureEvents_0[e] = $entry(fn);
  }
  );
  foreach(captureEvents_0, function(e, fn){
    $wnd.addEventListener(e, fn, true);
  }
  );
}

function $insertChild(parent_0, toAdd, index_0){
  var count = 0, child = parent_0.firstChild, before = null;
  while (child) {
    if (child.nodeType == 1) {
      if (count == index_0) {
        before = child;
        break;
      }
      ++count;
    }
    child = child.nextSibling;
  }
  parent_0.insertBefore(toAdd, before);
}

function $sinkEventsImpl(elem, bits){
  var chMask = (elem.__eventBits || 0) ^ bits;
  elem.__eventBits = bits;
  if (!chMask)
    return;
  chMask & 1 && (elem.onclick = bits & 1?dispatchEvent_1:null);
  chMask & 2 && (elem.ondblclick = bits & 2?dispatchEvent_1:null);
  chMask & 4 && (elem.onmousedown = bits & 4?dispatchEvent_1:null);
  chMask & 8 && (elem.onmouseup = bits & 8?dispatchEvent_1:null);
  chMask & 16 && (elem.onmouseover = bits & 16?dispatchEvent_1:null);
  chMask & 32 && (elem.onmouseout = bits & 32?dispatchEvent_1:null);
  chMask & 64 && (elem.onmousemove = bits & 64?dispatchEvent_1:null);
  chMask & 128 && (elem.onkeydown = bits & 128?dispatchEvent_1:null);
  chMask & 256 && (elem.onkeypress = bits & 256?dispatchEvent_1:null);
  chMask & 512 && (elem.onkeyup = bits & 512?dispatchEvent_1:null);
  chMask & 1024 && (elem.onchange = bits & 1024?dispatchEvent_1:null);
  chMask & 2048 && (elem.onfocus = bits & 2048?dispatchEvent_1:null);
  chMask & 4096 && (elem.onblur = bits & 4096?dispatchEvent_1:null);
  chMask & 8192 && (elem.onlosecapture = bits & 8192?dispatchEvent_1:null);
  chMask & 16384 && (elem.onscroll = bits & 16384?dispatchEvent_1:null);
  chMask & 32768 && (elem.onload = bits & 32768?dispatchUnhandledEvent:null);
  chMask & 65536 && (elem.onerror = bits & 65536?dispatchEvent_1:null);
  chMask & 131072 && (elem.onmousewheel = bits & 131072?dispatchEvent_1:null);
  chMask & 262144 && (elem.oncontextmenu = bits & 262144?dispatchEvent_1:null);
  chMask & $intern_14 && (elem.onpaste = bits & $intern_14?dispatchEvent_1:null);
  chMask & 1048576 && (elem.ontouchstart = bits & 1048576?dispatchEvent_1:null);
  chMask & 2097152 && (elem.ontouchmove = bits & 2097152?dispatchEvent_1:null);
  chMask & $intern_15 && (elem.ontouchend = bits & $intern_15?dispatchEvent_1:null);
  chMask & 8388608 && (elem.ontouchcancel = bits & 8388608?dispatchEvent_1:null);
  chMask & $intern_24 && (elem.ongesturestart = bits & $intern_24?dispatchEvent_1:null);
  chMask & $intern_25 && (elem.ongesturechange = bits & $intern_25?dispatchEvent_1:null);
  chMask & $intern_26 && (elem.ongestureend = bits & $intern_26?dispatchEvent_1:null);
}

function dispatchCapturedEvent(evt){
  $clinit_DOM();
}

function dispatchCapturedMouseEvent(evt){
  $clinit_DOM();
  return;
}

function dispatchDragEvent(evt){
  ($clinit_DOMImpl() , evt).preventDefault();
  dispatchEvent_2(evt);
}

function dispatchEvent_2(evt){
  var element;
  element = getFirstAncestorWithListener(evt);
  if (!element) {
    return;
  }
  dispatchEvent_0(evt, element.nodeType != 1?null:element, getEventListener(element));
}

function dispatchUnhandledEvent_0(evt){
  var element;
  element = ($clinit_DOMImpl() , evt).currentTarget || $wnd;
  element['__gwtLastUnhandledEvent'] = evt.type;
  dispatchEvent_2(evt);
}

function getFirstAncestorWithListener(evt){
  var curElem;
  curElem = ($clinit_DOMImpl() , evt).currentTarget || $wnd;
  while (!!curElem && !getEventListener(curElem)) {
    curElem = curElem.parentNode;
  }
  return curElem;
}

var bitlessEventDispatchers, captureEventDispatchers, dispatchEvent_1, dispatchUnhandledEvent;
function $get(this$static, elem){
  var index_0;
  index_0 = getIndex(elem);
  if (index_0 < 0) {
    return null;
  }
  return castTo($get_2(this$static.uiObjectList, index_0), 9);
}

function $put_0(this$static, uiObject){
  var index_0;
  if (!this$static.freeList) {
    index_0 = this$static.uiObjectList.array.length;
    $add_6(this$static.uiObjectList, uiObject);
  }
   else {
    index_0 = this$static.freeList.index_0;
    $set(this$static.uiObjectList, index_0, uiObject);
    this$static.freeList = this$static.freeList.next_0;
  }
  ($clinit_DOM() , uiObject.element)['__uiObjectID'] = index_0;
}

function $removeByElement(this$static, elem){
  var index_0;
  index_0 = getIndex(elem);
  elem['__uiObjectID'] = null;
  $set(this$static.uiObjectList, index_0, null);
  this$static.freeList = new ElementMapperImpl$FreeNode(index_0, this$static.freeList);
}

function ElementMapperImpl(){
  this.uiObjectList = new ArrayList;
}

function getIndex(elem){
  var index_0 = elem['__uiObjectID'];
  return index_0 == null?-1:index_0;
}

defineClass(397, 1, {}, ElementMapperImpl);
_.freeList = null;
var Lcom_google_gwt_user_client_impl_ElementMapperImpl_2_classLit = createForClass('com.google.gwt.user.client.impl', 'ElementMapperImpl', 397);
function ElementMapperImpl$FreeNode(index_0, next){
  this.index_0 = index_0;
  this.next_0 = next;
}

defineClass(398, 1, {}, ElementMapperImpl$FreeNode);
_.index_0 = 0;
var Lcom_google_gwt_user_client_impl_ElementMapperImpl$FreeNode_2_classLit = createForClass('com.google.gwt.user.client.impl', 'ElementMapperImpl/FreeNode', 398);
function foreach_0(map_0, fn){
  for (var e in map_0) {
    map_0.hasOwnProperty(e) && fn(e, map_0[e]);
  }
}

function $initWindowCloseHandler(){
  var oldOnBeforeUnload = $wnd.onbeforeunload;
  var oldOnUnload = $wnd.onunload;
  $wnd.onbeforeunload = function(evt){
    var ret, oldRet;
    try {
      ret = $entry(onClosing)();
    }
     finally {
      oldRet = oldOnBeforeUnload && oldOnBeforeUnload(evt);
    }
    if (ret != null) {
      return ret;
    }
    if (oldRet != null) {
      return oldRet;
    }
  }
  ;
  $wnd.onunload = $entry(function(evt){
    try {
      closeHandlersInitialized && fire_0((!handlers_0 && (handlers_0 = new Window$WindowHandlers) , handlers_0));
    }
     finally {
      oldOnUnload && oldOnUnload(evt);
      $wnd.onresize = null;
      $wnd.onscroll = null;
      $wnd.onbeforeunload = null;
      $wnd.onunload = null;
    }
  }
  );
}

function IncompatibleRemoteServiceException(){
  RuntimeException_0.call(this, 'This application is out of date, please click the refresh button on your browser.');
}

function IncompatibleRemoteServiceException_0(msg){
  RuntimeException_0.call(this, 'This application is out of date, please click the refresh button on your browser. ( ' + msg + ' )');
}

function IncompatibleRemoteServiceException_1(cause){
  RuntimeException_1.call(this, 'The response could not be deserialized', cause);
}

defineClass(99, 7, $intern_3, IncompatibleRemoteServiceException, IncompatibleRemoteServiceException_0, IncompatibleRemoteServiceException_1);
var Lcom_google_gwt_user_client_rpc_IncompatibleRemoteServiceException_2_classLit = createForClass('com.google.gwt.user.client.rpc', 'IncompatibleRemoteServiceException', 99);
function deserialize(streamReader, instance){
  setDetailMessage(instance, $getString_0(streamReader, streamReader.results[--streamReader.index_0]));
}

function instantiate(streamReader){
  return new IncompatibleRemoteServiceException;
}

function serialize(streamWriter, instance){
  $writeString(streamWriter, instance.detailMessage);
}

function InvocationException(s){
  RuntimeException_1.call(this, s, null);
}

function InvocationException_0(s, cause){
  RuntimeException_1.call(this, s, cause);
}

defineClass(85, 7, $intern_3, InvocationException, InvocationException_0);
var Lcom_google_gwt_user_client_rpc_InvocationException_2_classLit = createForClass('com.google.gwt.user.client.rpc', 'InvocationException', 85);
function $create(this$static, serviceEntryPoint){
  this$static.builder = new RequestBuilder(($clinit_RequestBuilder() , POST), serviceEntryPoint);
  return this$static;
}

function $doFinish(rb){
  $setHeader(rb, 'X-GWT-Permutation', ($clinit_Impl() , $strongName));
  $setHeader(rb, 'X-GWT-Module-Base', getModuleBaseURL());
}

function $doSetCallback(rb, callback){
  throwIfNull('callback', callback);
  rb.callback = callback;
}

function $doSetRequestData(rb, data_0){
  rb.requestData = data_0;
}

function $finish_0(this$static){
  try {
    $doFinish(this$static.builder);
    return this$static.builder;
  }
   finally {
    this$static.builder = null;
  }
}

function $setCallback(this$static, callback){
  $doSetCallback(this$static.builder, callback);
  return this$static;
}

function $setContentType(this$static){
  $setHeader(this$static.builder, 'Content-Type', 'text/x-gwt-rpc; charset=utf-8');
  return this$static;
}

function $setRequestData(this$static, data_0){
  $doSetRequestData(this$static.builder, data_0);
  return this$static;
}

function RpcRequestBuilder(){
}

defineClass(341, 1, {}, RpcRequestBuilder);
var Lcom_google_gwt_user_client_rpc_RpcRequestBuilder_2_classLit = createForClass('com.google.gwt.user.client.rpc', 'RpcRequestBuilder', 341);
function RpcTokenException(){
  RuntimeException_0.call(this, 'Invalid RPC token');
}

defineClass(297, 7, $intern_3, RpcTokenException);
var Lcom_google_gwt_user_client_rpc_RpcTokenException_2_classLit = createForClass('com.google.gwt.user.client.rpc', 'RpcTokenException', 297);
function deserialize_0(streamReader, instance){
  setDetailMessage(instance, $getString_0(streamReader, streamReader.results[--streamReader.index_0]));
}

function instantiate_0(streamReader){
  return new RpcTokenException;
}

function SerializationException(msg){
  Exception.call(this, msg);
}

defineClass(45, 60, {45:1, 3:1, 6:1}, SerializationException);
var Lcom_google_gwt_user_client_rpc_SerializationException_2_classLit = createForClass('com.google.gwt.user.client.rpc', 'SerializationException', 45);
function ServiceDefTarget$NoServiceEntryPointSpecifiedException(){
  InvocationException.call(this, 'Service implementation URL not specified');
}

defineClass(234, 85, $intern_3, ServiceDefTarget$NoServiceEntryPointSpecifiedException);
var Lcom_google_gwt_user_client_rpc_ServiceDefTarget$NoServiceEntryPointSpecifiedException_2_classLit = createForClass('com.google.gwt.user.client.rpc', 'ServiceDefTarget/NoServiceEntryPointSpecifiedException', 234);
function StatusCodeException(statusCode, statusText, encodedResponse){
  InvocationException.call(this, statusCode + ' ' + statusText + ' ' + encodedResponse);
}

defineClass(354, 85, $intern_3, StatusCodeException);
var Lcom_google_gwt_user_client_rpc_StatusCodeException_2_classLit = createForClass('com.google.gwt.user.client.rpc', 'StatusCodeException', 354);
function serialize_0(streamWriter, instance){
  $writeString(streamWriter, instance.$_nullField);
}

function deserialize_1(streamReader, instance){
}

function instantiate_1(streamReader){
  return $readDouble(streamReader);
}

function serialize_1(streamWriter, instance){
  $writeDouble(streamWriter, (checkCriticalNotNull(instance) , instance));
}

function deserialize_2(streamReader, instance){
}

function instantiate_2(streamReader){
  return valueOf_3(streamReader.results[--streamReader.index_0]);
}

function serialize_2(streamWriter, instance){
  $writeInt(streamWriter, instance.value_0);
}

function deserialize_3(streamReader, instance){
}

function instantiate_3(streamReader){
  return valueOf_4($readLong(streamReader));
}

function serialize_3(streamWriter, instance){
  $append_0(streamWriter, longToBase64(instance.value_0));
}

function deserialize_4(streamReader, instance){
  var itemIndex;
  for (itemIndex = 0; itemIndex < instance.length; ++itemIndex) {
    setCheck(instance, itemIndex, $readObject(streamReader));
  }
}

function deserialize_5(streamReader, instance){
}

function instantiate_4(streamReader){
  return $getString_0(streamReader, streamReader.results[--streamReader.index_0]);
}

function serialize_4(streamWriter, instance){
  $append_0(streamWriter, '' + $addString(streamWriter, instance));
}

function setDetailMessage(instance, value_0){
  instance.detailMessage = value_0;
}

function deserialize_6(streamReader, instance){
  deserialize_8(streamReader, instance);
}

function instantiate_5(streamReader){
  return new ArrayList;
}

function deserialize_7(streamReader, instance){
}

function instantiate_6(streamReader){
  var array, i, size_0;
  size_0 = streamReader.results[--streamReader.index_0];
  array = initUnidimensionalArray(Ljava_lang_Object_2_classLit, $intern_2, 1, size_0, 5, 1);
  for (i = 0; i < size_0; ++i) {
    array[i] = $readObject(streamReader);
  }
  return new Arrays$ArrayList(array);
}

function deserialize_8(streamReader, instance){
  var i, obj, size_0;
  size_0 = streamReader.results[--streamReader.index_0];
  for (i = 0; i < size_0; ++i) {
    obj = $readObject(streamReader);
    instance.add_0(obj);
  }
}

function deserialize_9(streamReader, instance){
}

function instantiate_7(streamReader){
  return $clinit_Collections() , $clinit_Collections() , EMPTY_LIST;
}

function deserialize_10(streamReader, instance){
}

function instantiate_8(streamReader){
  return $clinit_Collections() , new Collections$SingletonList($readObject(streamReader));
}

function deserialize_11(streamReader, instance){
  deserialize_8(streamReader, instance);
}

function instantiate_9(streamReader){
  return new LinkedList;
}

function deserialize_12(streamReader, instance){
  deserialize_8(streamReader, instance);
}

function instantiate_10(streamReader){
  return new Stack;
}

function deserialize_13(streamReader, instance){
  deserialize_8(streamReader, instance);
}

function instantiate_11(streamReader){
  return new Vector;
}

function $setFlags(this$static, flags){
  this$static.flags = flags;
}

function $setVersion(this$static, version){
  this$static.version = version;
}

function base64Append(sb, digit, haveNonZero){
  var c;
  digit > 0 && (haveNonZero = true);
  if (haveNonZero) {
    digit < 26?(c = 65 + digit):digit < 52?(c = 97 + digit - 26):digit < 62?(c = 48 + digit - 52):digit == 62?(c = 36):(c = 95);
    $append_1(sb, c & $intern_11);
  }
  return haveNonZero;
}

function base64Value(digit){
  if (digit >= 65 && digit <= 90) {
    return digit - 65;
  }
  if (digit >= 97) {
    return digit - 97 + 26;
  }
  if (digit >= 48 && digit <= 57) {
    return digit - 48 + 52;
  }
  if (digit == 36) {
    return 62;
  }
  return 63;
}

function longFromBase64(value_0){
  var len, longVal, pos;
  pos = 0;
  longVal = base64Value($charAt_0(value_0, pos++));
  len = value_0.length;
  while (pos < len) {
    longVal = shl_0(longVal, 6);
    longVal = or_0(longVal, base64Value($charAt_0(value_0, pos++)));
  }
  return longVal;
}

function longToBase64(value_0){
  var haveNonZero, high, low, sb, v;
  low = toInt_0(and_0(value_0, -1));
  high = toInt_0(shr_0(value_0, 32));
  sb = new StringBuilder;
  haveNonZero = base64Append(sb, high >> 28 & 15, false);
  haveNonZero = base64Append(sb, high >> 22 & 63, haveNonZero);
  haveNonZero = base64Append(sb, high >> 16 & 63, haveNonZero);
  haveNonZero = base64Append(sb, high >> 10 & 63, haveNonZero);
  haveNonZero = base64Append(sb, high >> 4 & 63, haveNonZero);
  v = (high & 15) << 2 | low >> 30 & 3;
  haveNonZero = base64Append(sb, v, haveNonZero);
  haveNonZero = base64Append(sb, low >> 24 & 63, haveNonZero);
  haveNonZero = base64Append(sb, low >> 18 & 63, haveNonZero);
  haveNonZero = base64Append(sb, low >> 12 & 63, haveNonZero);
  base64Append(sb, low >> 6 & 63, haveNonZero);
  base64Append(sb, low & 63, true);
  return sb.string;
}

defineClass(158, 1, {});
_.flags = 0;
_.version = 7;
var Lcom_google_gwt_user_client_rpc_impl_AbstractSerializationStream_2_classLit = createForClass('com.google.gwt.user.client.rpc.impl', 'AbstractSerializationStream', 158);
function $readObject(this$static){
  var token, typeSignature, id_0, instance;
  token = this$static.results[--this$static.index_0];
  if (token < 0) {
    return $get_2(this$static.seenArray, -(token + 1));
  }
  typeSignature = $getString_0(this$static, token);
  if (typeSignature == null) {
    return null;
  }
  return id_0 = ($add_6(this$static.seenArray, null) , this$static.seenArray.array.length) , instance = $instantiate(this$static.serializer, this$static, typeSignature) , $set(this$static.seenArray, id_0 - 1, instance) , $deserialize(this$static.serializer, this$static, instance, typeSignature) , instance;
}

defineClass(359, 158, {});
var Lcom_google_gwt_user_client_rpc_impl_AbstractSerializationStreamReader_2_classLit = createForClass('com.google.gwt.user.client.rpc.impl', 'AbstractSerializationStreamReader', 359);
function $addString(this$static, string){
  var index_0, o;
  if (string == null) {
    return 0;
  }
  o = castTo($getStringValue(this$static.stringMap, string), 30);
  if (o) {
    return o.value_0;
  }
  $add_6(this$static.stringTable, string);
  index_0 = this$static.stringTable.array.length;
  $putStringValue(this$static.stringMap, string, valueOf_3(index_0));
  return index_0;
}

function $writeDouble(this$static, fieldValue){
  append(this$static.encodeBuffer, '' + fieldValue);
}

function $writeInt(this$static, fieldValue){
  append(this$static.encodeBuffer, '' + fieldValue);
}

function $writeObject(this$static, instance){
  var objIndex, typeSignature;
  if (instance == null) {
    $append_0(this$static, '' + $addString(this$static, null));
    return;
  }
  objIndex = $containsKey(this$static.objectMap, instance)?castTo($get_1(this$static.objectMap, instance), 30).value_0:-1;
  if (objIndex >= 0) {
    append(this$static.encodeBuffer, '' + -(objIndex + 1));
    return;
  }
  $put_1(this$static.objectMap, instance, valueOf_3(this$static.objectCount++));
  typeSignature = $getObjectTypeSignature(this$static, instance);
  if (typeSignature == null) {
    throw toJs(new SerializationException('could not get type signature for ' + getClass__Ljava_lang_Class___devirtual$(instance)));
  }
  $append_0(this$static, '' + $addString(this$static, typeSignature));
  $serialize(this$static.serializer, this$static, instance, typeSignature);
}

function $writeString(this$static, value_0){
  $append_0(this$static, '' + $addString(this$static, value_0));
}

defineClass(332, 158, {});
_.objectCount = 0;
var Lcom_google_gwt_user_client_rpc_impl_AbstractSerializationStreamWriter_2_classLit = createForClass('com.google.gwt.user.client.rpc.impl', 'AbstractSerializationStreamWriter', 332);
function $getString_0(this$static, index_0){
  return index_0 > 0?this$static.stringTable[index_0 - 1]:null;
}

function $prepareToRead(this$static, encoded){
  var versionStr, pos;
  (versionStr = $substring_0(encoded, encoded.lastIndexOf(',') + 1, encoded.lastIndexOf(']')) , pos = versionStr.lastIndexOf('[') , pos >= 0 && (versionStr = (checkCriticalStringElementIndex(pos + 1, versionStr.length + 1) , versionStr.substr(pos + 1))) , __parseAndValidateInt($trim(versionStr))) < 8?(this$static.results = eval(encoded)):(this$static.results = safeEval(encoded));
  this$static.index_0 = this$static.results.length;
  this$static.seenArray.array.length = 0;
  $setVersion(this$static, this$static.results[--this$static.index_0]);
  $setFlags(this$static, this$static.results[--this$static.index_0]);
  if (this$static.version < 5 || this$static.version > 8) {
    throw toJs(new IncompatibleRemoteServiceException_0('Got version ' + this$static.version + ', expected version between ' + 5 + ' and ' + 8));
  }
  if (((this$static.flags | 3) ^ 3) != 0) {
    throw toJs(new IncompatibleRemoteServiceException_0('Got an unknown flag from server: ' + this$static.flags));
  }
  this$static.stringTable = this$static.results[--this$static.index_0];
}

function $readDouble(this$static){
  return Number(this$static.results[--this$static.index_0]);
}

function $readLong(this$static){
  var s = this$static.results[--this$static.index_0];
  return longFromBase64(s);
}

function ClientSerializationStreamReader(serializer){
  this.seenArray = new ArrayList;
  this.serializer = serializer;
}

defineClass(360, 359, {}, ClientSerializationStreamReader);
_.index_0 = 0;
var Lcom_google_gwt_user_client_rpc_impl_ClientSerializationStreamReader_2_classLit = createForClass('com.google.gwt.user.client.rpc.impl', 'ClientSerializationStreamReader', 360);
function $clinit_ClientSerializationStreamWriter(){
  $clinit_ClientSerializationStreamWriter = emptyMethod;
  regex_0 = getQuotingRegex();
}

function $append_0(this$static, token){
  append(this$static.encodeBuffer, token);
}

function $getObjectTypeSignature(this$static, o){
  var clazz, e, clazz_0, superclass;
  clazz = getClass__Ljava_lang_Class___devirtual$(o);
  if (instanceOf(o, 4)) {
    e = castTo(o, 4);
    clazz = (clazz_0 = e.___clazz , superclass = clazz_0.enumSuperclass , superclass == Ljava_lang_Enum_2_classLit?clazz_0:superclass);
  }
  return $getSerializationSignature(this$static.serializer, clazz);
}

function $toString_0(this$static){
  var buffer;
  buffer = new StringBuilder;
  append(buffer, '' + this$static.version);
  append(buffer, '' + this$static.flags);
  $writeStringTable(this$static, buffer);
  $append_4(buffer, this$static.encodeBuffer.string);
  return buffer.string;
}

function $writeStringTable(this$static, buffer){
  var s, s$iterator, stringTable;
  stringTable = this$static.stringTable;
  append(buffer, '' + stringTable.array.length);
  for (s$iterator = new ArrayList$1(stringTable); s$iterator.i < s$iterator.this$01.array.length;) {
    s = castToString($next_4(s$iterator));
    append(buffer, quoteString(s));
  }
  return buffer;
}

function ClientSerializationStreamWriter(serializer, moduleBaseURL, serializationPolicyStrongName){
  $clinit_ClientSerializationStreamWriter();
  this.objectMap = new IdentityHashMap;
  this.stringMap = new HashMap;
  this.stringTable = new ArrayList;
  this.serializer = serializer;
  this.moduleBaseURL = moduleBaseURL;
  this.serializationPolicyStrongName = serializationPolicyStrongName;
}

function append(sb, token){
  $clinit_ClientSerializationStreamWriter();
  sb.string += '' + token;
  sb.string += '|';
}

function getQuotingRegex(){
  var ua = navigator.userAgent.toLowerCase();
  if (ua.indexOf('android') != -1) {
    return /[\u0000\|\\\u0080-\uFFFF]/g;
  }
   else if (ua.indexOf('chrome/11') != -1) {
    return /[\u0000\|\\\u0300-\uFFFF]/g;
  }
   else if (ua.indexOf('webkit') != -1) {
    return /[\u0000\|\\\u0300-\u03ff\u0590-\u05FF\u0600-\u06ff\u0730-\u074A\u07eb-\u07f3\u0940-\u0963\u0980-\u09ff\u0a00-\u0a7f\u0b00-\u0b7f\u0e00-\u0e7f\u0f00-\u0fff\u1900-\u194f\u1a00-\u1a1f\u1b00-\u1b7f\u1cda-\u1cdc\u1dc0-\u1dff\u1f00-\u1fff\u2000-\u206f\u20d0-\u20ff\u2100-\u214f\u2300-\u23ff\u2a00-\u2aff\u3000-\u303f\uaab2-\uaab4\uD800-\uFFFF]/g;
  }
   else {
    return /[\u0000\|\\\uD800-\uFFFF]/g;
  }
}

function quoteString(str){
  var regex = regex_0;
  var idx = 0;
  var out = '';
  var result;
  while ((result = regex.exec(str)) != null) {
    out += str.substring(idx, result.index);
    idx = result.index + 1;
    var ch_0 = result[0].charCodeAt(0);
    if (ch_0 == 0) {
      out += '\\0';
    }
     else if (ch_0 == 92) {
      out += '\\\\';
    }
     else if (ch_0 == 124) {
      out += '\\!';
    }
     else {
      var hex = ch_0.toString(16);
      out += '\\u0000'.substring(0, 6 - hex.length) + hex;
    }
  }
  return out + str.substring(idx);
}

defineClass(333, 332, {}, ClientSerializationStreamWriter);
_.toString_0 = function toString_12(){
  return $toString_0(this);
}
;
var regex_0;
var Lcom_google_gwt_user_client_rpc_impl_ClientSerializationStreamWriter_2_classLit = createForClass('com.google.gwt.user.client.rpc.impl', 'ClientSerializationStreamWriter', 333);
function $createStreamReader(this$static, encoded){
  var clientSerializationStreamReader;
  clientSerializationStreamReader = new ClientSerializationStreamReader(this$static.serializer);
  $prepareToRead(clientSerializationStreamReader, getEncodedInstance(encoded));
  return clientSerializationStreamReader;
}

function $createStreamWriter(this$static){
  var clientSerializationStreamWriter;
  clientSerializationStreamWriter = new ClientSerializationStreamWriter(this$static.serializer, this$static.moduleBaseURL, this$static.serializationPolicyName);
  clientSerializationStreamWriter.objectCount = 0;
  $reset(clientSerializationStreamWriter.objectMap);
  $reset(clientSerializationStreamWriter.stringMap);
  clientSerializationStreamWriter.stringTable.array.length = 0;
  clientSerializationStreamWriter.encodeBuffer = new StringBuilder;
  $writeString(clientSerializationStreamWriter, clientSerializationStreamWriter.moduleBaseURL);
  $writeString(clientSerializationStreamWriter, clientSerializationStreamWriter.serializationPolicyStrongName);
  return clientSerializationStreamWriter;
}

function $doInvoke(this$static, responseReader, methodName, statsContext, requestData, callback){
  var ex, iex, rb;
  rb = $doPrepareRequestBuilderImpl(this$static, responseReader, methodName, statsContext, requestData, callback);
  try {
    return throwIfNull('callback', rb.callback) , $doSend(rb, rb.requestData, rb.callback);
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 57)) {
      ex = $e0;
      iex = new InvocationException_0('Unable to initiate the asynchronous service invocation (' + methodName + ') -- check the network connection', ex);
      callback.onFailure(iex);
    }
     else 
      throw toJs($e0);
  }
   finally {
    !!$stats && $stats_0($bytesStat(statsContext, methodName, requestData.length, 'requestSent'));
  }
  return null;
}

function $doPrepareRequestBuilderImpl(this$static, responseReader, methodName, statsContext, requestData, callback){
  var responseHandler;
  if (this$static.remoteServiceURL == null) {
    throw toJs(new ServiceDefTarget$NoServiceEntryPointSpecifiedException);
  }
  responseHandler = new RequestCallbackAdapter(this$static, methodName, statsContext, callback, responseReader);
  !this$static.rpcRequestBuilder && (this$static.rpcRequestBuilder = new RpcRequestBuilder);
  $create(this$static.rpcRequestBuilder, this$static.remoteServiceURL);
  $setCallback(this$static.rpcRequestBuilder, responseHandler);
  $setContentType(this$static.rpcRequestBuilder);
  $setRequestData(this$static.rpcRequestBuilder, requestData);
  return $finish_0(this$static.rpcRequestBuilder);
}

function RemoteServiceProxy(moduleBaseURL, serializer){
  this.moduleBaseURL = moduleBaseURL;
  this.remoteServiceURL = moduleBaseURL + 'customerService';
  this.serializer = serializer;
  this.serializationPolicyName = '6DBC54E14F9B88E8DAD3DE39B2917A04';
}

function getEncodedInstance(encodedResponse){
  if ($equals_1(encodedResponse.substr(0, 4), '//OK') || $equals_1(encodedResponse.substr(0, 4), '//EX')) {
    return checkCriticalStringElementIndex(4, encodedResponse.length + 1) , encodedResponse.substr(4);
  }
  return encodedResponse;
}

defineClass(233, 1, {});
var Lcom_google_gwt_user_client_rpc_impl_RemoteServiceProxy_2_classLit = createForClass('com.google.gwt.user.client.rpc.impl', 'RemoteServiceProxy', 233);
function $finish_1(this$static, callback, responseHeader){
  var payload;
  payload = $toString_0(this$static.streamWriter);
  !!$stats && $stats_0($timeStat(this$static.statsContext, this$static.fullServiceName, 'requestSerialized'));
  return $doInvoke(this$static.this$01, responseHeader, this$static.fullServiceName, this$static.statsContext, payload, callback);
}

function $start_0(this$static, paramCount){
  var toReturn;
  !!$stats && $stats_0($timeStat(this$static.statsContext, this$static.fullServiceName, 'begin'));
  this$static.streamWriter = (toReturn = $createStreamWriter(this$static.this$01) , toReturn);
  $writeString(this$static.streamWriter, 'com.ipms.web.service.CustomerRpcService');
  $writeString(this$static.streamWriter, this$static.methodName);
  $writeInt(this$static.streamWriter, paramCount);
  return this$static.streamWriter;
}

function RemoteServiceProxy$ServiceHelper(this$0, methodName){
  this.this$01 = this$0;
  this.fullServiceName = 'CustomerRpcService_Proxy.' + methodName;
  this.methodName = methodName;
  this.statsContext = new RpcStatsContext;
}

defineClass(69, 1, {}, RemoteServiceProxy$ServiceHelper);
var Lcom_google_gwt_user_client_rpc_impl_RemoteServiceProxy$ServiceHelper_2_classLit = createForClass('com.google.gwt.user.client.rpc.impl', 'RemoteServiceProxy/ServiceHelper', 69);
function $onError(this$static, exception){
  this$static.callback.onFailure(exception);
}

function $onResponseReceived(this$static, response){
  var caught, e, encodedResponse, result, statusCode;
  result = null;
  caught = null;
  try {
    encodedResponse = response.xmlHttpRequest.responseText;
    statusCode = response.xmlHttpRequest.status;
    !!$stats && $stats_0($bytesStat(this$static.statsContext, this$static.methodName, encodedResponse.length, 'responseReceived'));
    statusCode != 200?(caught = new StatusCodeException(statusCode, response.xmlHttpRequest.statusText, encodedResponse)):encodedResponse == null?(caught = new InvocationException('No response payload from ' + this$static.methodName)):$equals_1(encodedResponse.substr(0, 4), '//OK')?(result = this$static.responseReader.read($createStreamReader(this$static.streamFactory, encodedResponse))):$equals_1(encodedResponse.substr(0, 4), '//EX')?(caught = castTo($readObject($createStreamReader(this$static.streamFactory, encodedResponse)), 6)):(caught = new InvocationException(encodedResponse + ' from ' + this$static.methodName));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 45)) {
      e = $e0;
      caught = new IncompatibleRemoteServiceException_1(e);
    }
     else if (instanceOf($e0, 6)) {
      e = $e0;
      caught = e;
    }
     else 
      throw toJs($e0);
  }
   finally {
    !!$stats && $stats_0($timeStat(this$static.statsContext, this$static.methodName, 'responseDeserialized'));
  }
  try {
    !caught?this$static.callback.onSuccess(result):this$static.callback.onFailure(caught);
  }
   finally {
    !!$stats && $stats_0($timeStat(this$static.statsContext, this$static.methodName, 'end'));
  }
}

function RequestCallbackAdapter(streamFactory, methodName, statsContext, callback, responseReader){
  this.streamFactory = streamFactory;
  this.callback = callback;
  this.methodName = methodName;
  this.statsContext = statsContext;
  this.responseReader = responseReader;
}

defineClass(306, 1, {}, RequestCallbackAdapter);
var Lcom_google_gwt_user_client_rpc_impl_RequestCallbackAdapter_2_classLit = createForClass('com.google.gwt.user.client.rpc.impl', 'RequestCallbackAdapter', 306);
function $clinit_RequestCallbackAdapter$ResponseReader(){
  $clinit_RequestCallbackAdapter$ResponseReader = emptyMethod;
  BOOLEAN = new RequestCallbackAdapter$ResponseReader$1;
  BYTE = new RequestCallbackAdapter$ResponseReader$2;
  CHAR = new RequestCallbackAdapter$ResponseReader$3;
  DOUBLE_0 = new RequestCallbackAdapter$ResponseReader$4;
  FLOAT = new RequestCallbackAdapter$ResponseReader$5;
  INT = new RequestCallbackAdapter$ResponseReader$6;
  LONG = new RequestCallbackAdapter$ResponseReader$7;
  OBJECT = new RequestCallbackAdapter$ResponseReader$8;
  SHORT = new RequestCallbackAdapter$ResponseReader$9;
  STRING = new RequestCallbackAdapter$ResponseReader$10;
  VOID = new RequestCallbackAdapter$ResponseReader$11;
}

function RequestCallbackAdapter$ResponseReader(enum$name, enum$ordinal){
  Enum.call(this, enum$name, enum$ordinal);
}

function values_7(){
  $clinit_RequestCallbackAdapter$ResponseReader();
  return stampJavaTypeInfo(getClassLiteralForArray(Lcom_google_gwt_user_client_rpc_impl_RequestCallbackAdapter$ResponseReader_2_classLit, 1), $intern_2, 22, 0, [BOOLEAN, BYTE, CHAR, DOUBLE_0, FLOAT, INT, LONG, OBJECT, SHORT, STRING, VOID]);
}

defineClass(22, 4, $intern_27);
var BOOLEAN, BYTE, CHAR, DOUBLE_0, FLOAT, INT, LONG, OBJECT, SHORT, STRING, VOID;
var Lcom_google_gwt_user_client_rpc_impl_RequestCallbackAdapter$ResponseReader_2_classLit = createForEnum('com.google.gwt.user.client.rpc.impl', 'RequestCallbackAdapter/ResponseReader', 22, Ljava_lang_Enum_2_classLit, values_7);
function RequestCallbackAdapter$ResponseReader$1(){
  RequestCallbackAdapter$ResponseReader.call(this, 'BOOLEAN', 0);
}

defineClass(307, 22, $intern_27, RequestCallbackAdapter$ResponseReader$1);
_.read = function read(streamReader){
  return $clinit_Boolean() , streamReader.results[--streamReader.index_0]?true:false;
}
;
var Lcom_google_gwt_user_client_rpc_impl_RequestCallbackAdapter$ResponseReader$1_2_classLit = createForEnum('com.google.gwt.user.client.rpc.impl', 'RequestCallbackAdapter/ResponseReader/1', 307, Lcom_google_gwt_user_client_rpc_impl_RequestCallbackAdapter$ResponseReader_2_classLit, null);
function RequestCallbackAdapter$ResponseReader$10(){
  RequestCallbackAdapter$ResponseReader.call(this, 'STRING', 9);
}

defineClass(316, 22, $intern_27, RequestCallbackAdapter$ResponseReader$10);
_.read = function read_0(streamReader){
  return $getString_0(streamReader, streamReader.results[--streamReader.index_0]);
}
;
var Lcom_google_gwt_user_client_rpc_impl_RequestCallbackAdapter$ResponseReader$10_2_classLit = createForEnum('com.google.gwt.user.client.rpc.impl', 'RequestCallbackAdapter/ResponseReader/10', 316, Lcom_google_gwt_user_client_rpc_impl_RequestCallbackAdapter$ResponseReader_2_classLit, null);
function RequestCallbackAdapter$ResponseReader$11(){
  RequestCallbackAdapter$ResponseReader.call(this, 'VOID', 10);
}

defineClass(317, 22, $intern_27, RequestCallbackAdapter$ResponseReader$11);
_.read = function read_1(streamReader){
  return null;
}
;
var Lcom_google_gwt_user_client_rpc_impl_RequestCallbackAdapter$ResponseReader$11_2_classLit = createForEnum('com.google.gwt.user.client.rpc.impl', 'RequestCallbackAdapter/ResponseReader/11', 317, Lcom_google_gwt_user_client_rpc_impl_RequestCallbackAdapter$ResponseReader_2_classLit, null);
function RequestCallbackAdapter$ResponseReader$2(){
  RequestCallbackAdapter$ResponseReader.call(this, 'BYTE', 1);
}

defineClass(308, 22, $intern_27, RequestCallbackAdapter$ResponseReader$2);
_.read = function read_2(streamReader){
  return get_1(streamReader.results[--streamReader.index_0]);
}
;
var Lcom_google_gwt_user_client_rpc_impl_RequestCallbackAdapter$ResponseReader$2_2_classLit = createForEnum('com.google.gwt.user.client.rpc.impl', 'RequestCallbackAdapter/ResponseReader/2', 308, Lcom_google_gwt_user_client_rpc_impl_RequestCallbackAdapter$ResponseReader_2_classLit, null);
function RequestCallbackAdapter$ResponseReader$3(){
  RequestCallbackAdapter$ResponseReader.call(this, 'CHAR', 2);
}

defineClass(309, 22, $intern_27, RequestCallbackAdapter$ResponseReader$3);
_.read = function read_3(streamReader){
  return valueOf_2(streamReader.results[--streamReader.index_0]);
}
;
var Lcom_google_gwt_user_client_rpc_impl_RequestCallbackAdapter$ResponseReader$3_2_classLit = createForEnum('com.google.gwt.user.client.rpc.impl', 'RequestCallbackAdapter/ResponseReader/3', 309, Lcom_google_gwt_user_client_rpc_impl_RequestCallbackAdapter$ResponseReader_2_classLit, null);
function RequestCallbackAdapter$ResponseReader$4(){
  RequestCallbackAdapter$ResponseReader.call(this, 'DOUBLE', 3);
}

defineClass(310, 22, $intern_27, RequestCallbackAdapter$ResponseReader$4);
_.read = function read_4(streamReader){
  return $readDouble(streamReader);
}
;
var Lcom_google_gwt_user_client_rpc_impl_RequestCallbackAdapter$ResponseReader$4_2_classLit = createForEnum('com.google.gwt.user.client.rpc.impl', 'RequestCallbackAdapter/ResponseReader/4', 310, Lcom_google_gwt_user_client_rpc_impl_RequestCallbackAdapter$ResponseReader_2_classLit, null);
function RequestCallbackAdapter$ResponseReader$5(){
  RequestCallbackAdapter$ResponseReader.call(this, 'FLOAT', 4);
}

defineClass(311, 22, $intern_27, RequestCallbackAdapter$ResponseReader$5);
_.read = function read_5(streamReader){
  return new Float(Number(streamReader.results[--streamReader.index_0]));
}
;
var Lcom_google_gwt_user_client_rpc_impl_RequestCallbackAdapter$ResponseReader$5_2_classLit = createForEnum('com.google.gwt.user.client.rpc.impl', 'RequestCallbackAdapter/ResponseReader/5', 311, Lcom_google_gwt_user_client_rpc_impl_RequestCallbackAdapter$ResponseReader_2_classLit, null);
function RequestCallbackAdapter$ResponseReader$6(){
  RequestCallbackAdapter$ResponseReader.call(this, 'INT', 5);
}

defineClass(312, 22, $intern_27, RequestCallbackAdapter$ResponseReader$6);
_.read = function read_6(streamReader){
  return valueOf_3(streamReader.results[--streamReader.index_0]);
}
;
var Lcom_google_gwt_user_client_rpc_impl_RequestCallbackAdapter$ResponseReader$6_2_classLit = createForEnum('com.google.gwt.user.client.rpc.impl', 'RequestCallbackAdapter/ResponseReader/6', 312, Lcom_google_gwt_user_client_rpc_impl_RequestCallbackAdapter$ResponseReader_2_classLit, null);
function RequestCallbackAdapter$ResponseReader$7(){
  RequestCallbackAdapter$ResponseReader.call(this, 'LONG', 6);
}

defineClass(313, 22, $intern_27, RequestCallbackAdapter$ResponseReader$7);
_.read = function read_7(streamReader){
  return valueOf_4($readLong(streamReader));
}
;
var Lcom_google_gwt_user_client_rpc_impl_RequestCallbackAdapter$ResponseReader$7_2_classLit = createForEnum('com.google.gwt.user.client.rpc.impl', 'RequestCallbackAdapter/ResponseReader/7', 313, Lcom_google_gwt_user_client_rpc_impl_RequestCallbackAdapter$ResponseReader_2_classLit, null);
function RequestCallbackAdapter$ResponseReader$8(){
  RequestCallbackAdapter$ResponseReader.call(this, 'OBJECT', 7);
}

defineClass(314, 22, $intern_27, RequestCallbackAdapter$ResponseReader$8);
_.read = function read_8(streamReader){
  return $readObject(streamReader);
}
;
var Lcom_google_gwt_user_client_rpc_impl_RequestCallbackAdapter$ResponseReader$8_2_classLit = createForEnum('com.google.gwt.user.client.rpc.impl', 'RequestCallbackAdapter/ResponseReader/8', 314, Lcom_google_gwt_user_client_rpc_impl_RequestCallbackAdapter$ResponseReader_2_classLit, null);
function RequestCallbackAdapter$ResponseReader$9(){
  RequestCallbackAdapter$ResponseReader.call(this, 'SHORT', 8);
}

defineClass(315, 22, $intern_27, RequestCallbackAdapter$ResponseReader$9);
_.read = function read_9(streamReader){
  return valueOf_5(streamReader.results[--streamReader.index_0]);
}
;
var Lcom_google_gwt_user_client_rpc_impl_RequestCallbackAdapter$ResponseReader$9_2_classLit = createForEnum('com.google.gwt.user.client.rpc.impl', 'RequestCallbackAdapter/ResponseReader/9', 315, Lcom_google_gwt_user_client_rpc_impl_RequestCallbackAdapter$ResponseReader_2_classLit, null);
function $bytesStat(this$static, method, bytes, eventType){
  var stat = this$static.timeStat(method, eventType);
  stat.bytes = bytes;
  return stat;
}

function $stats_0(data_0){
  return $stats(data_0);
}

function $timeStat(this$static, method, eventType){
  return {moduleName:($clinit_Impl() , $moduleName), sessionId:$sessionId, subSystem:'rpc', evtGroup:this$static.requestId, method:method, millis:(new Date).getTime(), type:eventType};
}

function RpcStatsContext(){
  RpcStatsContext_0.call(this, requestIdCounter++);
}

function RpcStatsContext_0(requestId){
  this.requestId = requestId;
}

defineClass(157, 1, {}, RpcStatsContext);
_.timeStat = function timeStat(method, eventType){
  return $timeStat(this, method, eventType);
}
;
_.requestId = 0;
var requestIdCounter = 0;
var Lcom_google_gwt_user_client_rpc_impl_RpcStatsContext_2_classLit = createForClass('com.google.gwt.user.client.rpc.impl', 'RpcStatsContext', 157);
function $check(this$static, typeSignature){
  if (!this$static.methodMapNative[typeSignature]) {
    throw toJs(new SerializationException(typeSignature));
  }
}

function $deserialize(this$static, stream, instance, typeSignature){
  $check(this$static, typeSignature);
  $deserialize_0(this$static.methodMapNative, stream, instance, typeSignature);
}

function $getSerializationSignature(this$static, clazz){
  return this$static.signatureMapNative[getObjectIdentityHashCode(clazz)];
}

function $instantiate(this$static, stream, typeSignature){
  $check(this$static, typeSignature);
  return $instantiate_0(this$static.methodMapNative, stream, typeSignature);
}

function $serialize(this$static, stream, instance, typeSignature){
  $check(this$static, typeSignature);
  $serialize_0(this$static.methodMapNative, stream, instance, typeSignature);
}

function SerializerBase(methodMapNative, signatureMapNative){
  new HashMap;
  this.methodMapNative = methodMapNative;
  this.signatureMapNative = signatureMapNative;
}

defineClass(295, 1, {});
var Lcom_google_gwt_user_client_rpc_impl_SerializerBase_2_classLit = createForClass('com.google.gwt.user.client.rpc.impl', 'SerializerBase', 295);
function $deserialize_0(this$static, stream, instance, signature){
  this$static[signature][1](stream, instance);
}

function $instantiate_0(this$static, stream, signature){
  return this$static[signature][0](stream);
}

function $serialize_0(this$static, stream, instance, signature){
  this$static[signature][2](stream, instance);
}

function $clear_0(this$static){
  var it;
  it = new WidgetCollection$WidgetIterator(this$static.children);
  while (it.index_0 < it.this$01.size_0) {
    $next_1(it);
    $remove_5(it);
  }
}

defineClass(432, 8, $intern_28);
_.doAttachChildren = function doAttachChildren_1(){
  tryCommand(this, ($clinit_AttachDetachException() , attachCommand));
}
;
_.doDetachChildren = function doDetachChildren_1(){
  tryCommand(this, ($clinit_AttachDetachException() , detachCommand));
}
;
var Lcom_google_gwt_user_client_ui_Panel_2_classLit = createForClass('com.google.gwt.user.client.ui', 'Panel', 432);
function $add(this$static, child, container){
  $removeFromParent(child);
  $add_4(this$static.children, child);
  $clinit_DOM();
  $appendChild(container, resolve(child.element));
  $setParent(child, this$static);
}

function $checkIndexBoundsForAccess(this$static, index_0){
  if (index_0 < 0 || index_0 >= this$static.children.size_0) {
    throw toJs(new IndexOutOfBoundsException);
  }
}

function $getWidgetIndex(this$static, child){
  return $indexOf(this$static.children, child);
}

function $remove(this$static, w){
  var elem;
  if (w.parent_0 != this$static) {
    return false;
  }
  try {
    $setParent(w, null);
  }
   finally {
    elem = ($clinit_DOM() , w.element);
    $removeChild((null , $getParentElement_0(($clinit_DOMImpl() , elem))), elem);
    $remove_4(this$static.children, w);
  }
  return true;
}

function ComplexPanel(){
  this.children = new WidgetCollection(this);
}

defineClass(107, 432, $intern_28);
_.iterator = function iterator(){
  return new WidgetCollection$WidgetIterator(this.children);
}
;
_.remove = function remove_0(w){
  return $remove(this, w);
}
;
var Lcom_google_gwt_user_client_ui_ComplexPanel_2_classLit = createForClass('com.google.gwt.user.client.ui', 'ComplexPanel', 107);
function $add_0(this$static, w){
  $add(this$static, w, ($clinit_DOM() , this$static.element));
}

function changeToStaticPositioning(elem){
  elem.style['left'] = '';
  elem.style['top'] = '';
  elem.style['position'] = '';
}

defineClass(177, 107, $intern_28);
_.remove = function remove_1(w){
  var removed;
  removed = $remove(this, w);
  removed && changeToStaticPositioning(($clinit_DOM() , w.element));
  return removed;
}
;
var Lcom_google_gwt_user_client_ui_AbsolutePanel_2_classLit = createForClass('com.google.gwt.user.client.ui', 'AbsolutePanel', 177);
function create_1(resource){
  return new ClippedImagePrototype(resource.url_0, resource.left_0, resource.top_0, resource.width_0, resource.height_0);
}

defineClass(456, 1, {});
var Lcom_google_gwt_user_client_ui_AbstractImagePrototype_2_classLit = createForClass('com.google.gwt.user.client.ui', 'AbstractImagePrototype', 456);
function $clinit_AttachDetachException(){
  $clinit_AttachDetachException = emptyMethod;
  attachCommand = new AttachDetachException$1;
  detachCommand = new AttachDetachException$2;
}

function AttachDetachException(causes){
  UmbrellaException_0.call(this, causes);
}

function tryCommand(hasWidgets, c){
  $clinit_AttachDetachException();
  var caught, e, w, w$iterator;
  caught = null;
  for (w$iterator = hasWidgets.iterator(); w$iterator.hasNext_0();) {
    w = castTo(w$iterator.next_1(), 8);
    try {
      c.execute_2(w);
    }
     catch ($e0) {
      $e0 = toJava($e0);
      if (instanceOf($e0, 6)) {
        e = $e0;
        !caught && (caught = new HashSet);
        $put_1(caught.map_0, e, caught);
      }
       else 
        throw toJs($e0);
    }
  }
  if (caught) {
    throw toJs(new AttachDetachException(caught));
  }
}

defineClass(178, 128, $intern_9, AttachDetachException);
var attachCommand, detachCommand;
var Lcom_google_gwt_user_client_ui_AttachDetachException_2_classLit = createForClass('com.google.gwt.user.client.ui', 'AttachDetachException', 178);
function AttachDetachException$1(){
}

defineClass(179, 1, {}, AttachDetachException$1);
_.execute_2 = function execute_7(w){
  w.onAttach();
}
;
var Lcom_google_gwt_user_client_ui_AttachDetachException$1_2_classLit = createForClass('com.google.gwt.user.client.ui', 'AttachDetachException/1', 179);
function AttachDetachException$2(){
}

defineClass(180, 1, {}, AttachDetachException$2);
_.execute_2 = function execute_8(w){
  w.onDetach();
}
;
var Lcom_google_gwt_user_client_ui_AttachDetachException$2_2_classLit = createForClass('com.google.gwt.user.client.ui', 'AttachDetachException/2', 180);
function $clinit_FocusWidget(){
  $clinit_FocusWidget = emptyMethod;
  $clinit_FocusImpl();
}

function $setEnabled(this$static, enabled){
  ($clinit_DOM() , this$static.element)['disabled'] = !enabled;
}

function FocusWidget(elem){
  $setElement_0(this, ($clinit_DOM() , elem));
}

defineClass(112, 8, $intern_20);
_.onAttach = function onAttach_1(){
  var tabIndex;
  $onAttach(this);
  tabIndex = $getTabIndex_0(($clinit_DOM() , this.element));
  -1 == tabIndex && (this.element.tabIndex = 0 , undefined);
}
;
var Lcom_google_gwt_user_client_ui_FocusWidget_2_classLit = createForClass('com.google.gwt.user.client.ui', 'FocusWidget', 112);
function ButtonBase(elem){
  FocusWidget.call(this, elem);
}

defineClass(209, 112, $intern_20);
var Lcom_google_gwt_user_client_ui_ButtonBase_2_classLit = createForClass('com.google.gwt.user.client.ui', 'ButtonBase', 209);
function Button(html){
  $clinit_FocusWidget();
  ButtonBase.call(this, $createPushButtonElement($doc));
  ($clinit_DOM() , this.element).className = 'gwt-Button';
  $setInnerHTML(this.element, html);
}

defineClass(54, 209, $intern_20, Button);
var Lcom_google_gwt_user_client_ui_Button_2_classLit = createForClass('com.google.gwt.user.client.ui', 'Button', 54);
function $setCellHorizontalAlignment(td, align_0){
  ($clinit_DOM() , td)['align'] = align_0.textAlignString;
}

function $setCellVerticalAlignment(td, align_0){
  $setCellVerticalAlignment_0(($clinit_DOM() , td), align_0);
}

function $setCellVerticalAlignment_0(td, align_0){
  td.style['verticalAlign'] = align_0.verticalAlignString;
}

function CellPanel(){
  ComplexPanel.call(this);
  this.table = ($clinit_DOM() , $createTableElement($doc));
  this.body_0 = $createTBodyElement($doc);
  $appendChild(this.table, resolve(this.body_0));
  $setElement(this, this.table);
}

defineClass(134, 107, $intern_28);
var Lcom_google_gwt_user_client_ui_CellPanel_2_classLit = createForClass('com.google.gwt.user.client.ui', 'CellPanel', 134);
function $add_1(this$static, w){
  var container, container_0, element;
  container = (container_0 = ($clinit_DOM() , $createDivElement($doc)) , container_0.style['width'] = '100%' , undefined , container_0.style['height'] = '0px' , undefined , container_0.style['padding'] = '0px' , undefined , container_0.style['margin'] = '0px' , undefined , container_0);
  $appendChild(this$static.element, resolve(container));
  $add(this$static, w, container);
  setVisible(container, false);
  container.style['height'] = '100%';
  element = w.element;
  $equals_1($getProperty(element.style, 'width'), '') && (w.element.style['width'] = '100%' , undefined);
  $equals_1($getProperty(element.style, 'height'), '') && (w.element.style['height'] = '100%' , undefined);
  setVisible(w.element, false);
}

function $showWidget(this$static, index_0){
  var oldWidget;
  $checkIndexBoundsForAccess(this$static, index_0);
  oldWidget = this$static.visibleWidget;
  this$static.visibleWidget = $get_0(this$static.children, index_0);
  if (this$static.visibleWidget != oldWidget) {
    !slideAnimation && (slideAnimation = new DeckPanel$SlideAnimation);
    $showWidget_0(slideAnimation, oldWidget, this$static.visibleWidget);
  }
}

function DeckPanel(){
  ComplexPanel.call(this);
  $setElement_0(this, ($clinit_DOM() , $createDivElement($doc)));
}

defineClass(321, 107, $intern_28, DeckPanel);
_.remove = function remove_2(w){
  var container, removed;
  container = ($clinit_DOM() , $clinit_DOM() , $getParentElement(w.element));
  removed = $remove(this, w);
  if (removed) {
    w.element.style['width'] = '';
    w.element.style['height'] = '';
    setVisible(w.element, true);
    $removeChild(this.element, container);
    this.visibleWidget == w && (this.visibleWidget = null);
  }
  return removed;
}
;
var slideAnimation;
var Lcom_google_gwt_user_client_ui_DeckPanel_2_classLit = createForClass('com.google.gwt.user.client.ui', 'DeckPanel', 321);
function $onUpdate(this$static, progress){
  var height1, height2;
  this$static.growing || (progress = 1 - progress);
  if (this$static.fixedHeight == -1) {
    height1 = round_int(progress * $getPropertyInt(this$static.container1, 'scrollHeight'));
    height2 = round_int((1 - progress) * $getPropertyInt(this$static.container2, 'scrollHeight'));
  }
   else {
    height1 = round_int(progress * this$static.fixedHeight);
    height2 = this$static.fixedHeight - height1;
  }
  if (height1 == 0) {
    height1 = 1;
    height2 = $wnd.Math.max(1, height2 - 1);
  }
   else if (height2 == 0) {
    height2 = 1;
    height1 = $wnd.Math.max(1, height1 - 1);
  }
  this$static.container1.style['height'] = height1 + 'px';
  this$static.container2.style['height'] = height2 + 'px';
}

function $showWidget_0(this$static, oldWidget, newWidget){
  var newContainer, newIndex, oldContainer, oldIndex;
  $cancel(this$static);
  newContainer = ($clinit_DOM() , $clinit_DOM() , $getParentElement(newWidget.element));
  newIndex = $getChildIndex($getParentElement_0(($clinit_DOMImpl() , newContainer)), newContainer);
  if (!oldWidget) {
    setVisible(newContainer, true);
    setVisible(newWidget.element, true);
    return;
  }
  this$static.oldWidget = oldWidget;
  oldContainer = (null , $getParentElement(oldWidget.element));
  oldIndex = $getChildIndex($getParentElement_0(oldContainer), oldContainer);
  if (newIndex > oldIndex) {
    this$static.container1 = oldContainer;
    this$static.container2 = newContainer;
    this$static.growing = false;
  }
   else {
    this$static.container1 = newContainer;
    this$static.container2 = oldContainer;
    this$static.growing = true;
  }
  setVisible(this$static.container1, this$static.growing);
  setVisible(this$static.container2, !this$static.growing);
  this$static.container1 = null;
  this$static.container2 = null;
  $setVisible(this$static.oldWidget, false);
  this$static.oldWidget = null;
  setVisible(newWidget.element, true);
}

function DeckPanel$SlideAnimation(){
  Animation_0.call(this);
}

defineClass(322, 116, {}, DeckPanel$SlideAnimation);
_.onComplete = function onComplete_0(){
  if (this.growing) {
    this.container1.style['height'] = '100%';
    setVisible(this.container1, true);
    setVisible(this.container2, false);
    this.container2.style['height'] = '100%';
  }
   else {
    setVisible(this.container1, false);
    this.container1.style['height'] = '100%';
    this.container2.style['height'] = '100%';
    setVisible(this.container2, true);
  }
  this.container1.style['overflow'] = 'visible';
  this.container2.style['overflow'] = 'visible';
  this.container1 = null;
  this.container2 = null;
  $setVisible(this.oldWidget, false);
  this.oldWidget = null;
}
;
_.onStart = function onStart_0(){
  this.container1.style['overflow'] = 'hidden';
  this.container2.style['overflow'] = 'hidden';
  $onUpdate(this, 0);
  setVisible(this.container1, true);
  setVisible(this.container2, true);
}
;
_.onUpdate = function onUpdate(progress){
  $onUpdate(this, progress);
}
;
_.container1 = null;
_.container2 = null;
_.fixedHeight = -1;
_.growing = false;
_.oldWidget = null;
var Lcom_google_gwt_user_client_ui_DeckPanel$SlideAnimation_2_classLit = createForClass('com.google.gwt.user.client.ui', 'DeckPanel/SlideAnimation', 322);
function $setTextOrHtml(this$static, content_0){
  $setInnerHTML(this$static.element, content_0);
  if (this$static.textDir != this$static.initialElementDir) {
    this$static.textDir = this$static.initialElementDir;
    setDirectionOnElement(this$static.element, this$static.initialElementDir);
  }
}

function DirectionalTextHelper(element){
  this.element = element;
  this.initialElementDir = getDirectionOnElement(element);
  this.textDir = this.initialElementDir;
}

defineClass(301, 1, {}, DirectionalTextHelper);
var Lcom_google_gwt_user_client_ui_DirectionalTextHelper_2_classLit = createForClass('com.google.gwt.user.client.ui', 'DirectionalTextHelper', 301);
function $remove_0(this$static, w){
  if (w == this$static.contentWrapper.widget) {
    $setContent(this$static, null);
    return true;
  }
  return false;
}

function $setContent(this$static, content_0){
  var currentContent;
  currentContent = this$static.contentWrapper.widget;
  if (currentContent) {
    $setWidget(this$static.contentWrapper, null);
    setStyleName(($clinit_DOM() , currentContent.element), 'content', false);
  }
  if (content_0) {
    $setWidget(this$static.contentWrapper, content_0);
    setStyleName(($clinit_DOM() , content_0.element), 'content', true);
    $setContentDisplay(this$static);
  }
}

function $setContentDisplay(this$static){
  if (this$static.isOpen) {
    $setStyleName_0(this$static, getStylePrimaryName(($clinit_DOM() , this$static.element)) + '-' + 'closed', false);
    $setStyleName_0(this$static, getStylePrimaryName(this$static.element) + '-' + 'open', true);
  }
   else {
    $setStyleName_0(this$static, getStylePrimaryName(($clinit_DOM() , this$static.element)) + '-' + 'open', false);
    $setStyleName_0(this$static, getStylePrimaryName(this$static.element) + '-' + 'closed', true);
  }
  if (this$static.contentWrapper.widget) {
    !contentAnimation && (contentAnimation = new DisclosurePanel$ContentAnimation);
    $setOpen_0(contentAnimation, this$static);
  }
}

function $setHeader_0(this$static, headerWidget){
  $setWidget(this$static.header, headerWidget);
}

function $setOpen(this$static, isOpen){
  if (this$static.isOpen != isOpen) {
    this$static.isOpen = isOpen;
    $setContentDisplay(this$static);
    this$static.isOpen?fire_1(this$static):fire_0(this$static);
  }
}

function DisclosurePanel(openImage, closedImage, headerText){
  this.mainPanel = new VerticalPanel;
  this.contentWrapper = new SimplePanel;
  this.header = new DisclosurePanel$ClickableHeader(this);
  $initWidget(this, this.mainPanel);
  $add_3(this.mainPanel, this.header);
  $add_3(this.mainPanel, this.contentWrapper);
  $getElement(this.contentWrapper).style['padding'] = '0px';
  $getElement(this.contentWrapper).style['overflow'] = 'hidden';
  ($clinit_DOM() , this.element).className = 'gwt-DisclosurePanel';
  $setContentDisplay(this);
  $setHeader_0(this, new DisclosurePanel$DefaultHeader(this, openImage, closedImage, headerText));
}

function DisclosurePanel_0(headerText){
  DisclosurePanel.call(this, ($clinit_DisclosurePanel_DefaultImages_default_InlineClientBundleGenerator$disclosurePanelOpenInitializer() , disclosurePanelOpen), ($clinit_DisclosurePanel_DefaultImages_default_InlineClientBundleGenerator$disclosurePanelClosedInitializer() , disclosurePanelClosed), headerText);
}

defineClass(71, 433, {16:1, 12:1, 14:1, 13:1, 39:1, 58:1, 17:1, 9:1, 8:1}, DisclosurePanel_0);
_.iterator = function iterator_0(){
  return createWidgetIterator(this, stampJavaTypeInfo(getClassLiteralForArray(Lcom_google_gwt_user_client_ui_Widget_2_classLit, 1), $intern_2, 8, 0, [this.contentWrapper.widget]));
}
;
_.remove = function remove_3(w){
  return $remove_0(this, w);
}
;
_.isOpen = false;
var contentAnimation;
var Lcom_google_gwt_user_client_ui_DisclosurePanel_2_classLit = createForClass('com.google.gwt.user.client.ui', 'DisclosurePanel', 71);
function $remove_1(this$static, w){
  if (this$static.widget != w) {
    return false;
  }
  try {
    $setParent(w, null);
  }
   finally {
    $removeChild(($clinit_DOM() , this$static.element), w.element);
    this$static.widget = null;
  }
  return true;
}

function $setWidget(this$static, w){
  if (w == this$static.widget) {
    return;
  }
  !!w && $removeFromParent(w);
  !!this$static.widget && $remove_1(this$static, this$static.widget);
  this$static.widget = w;
  if (w) {
    $clinit_DOM();
    $appendChild(this$static.element, resolve($getElement(this$static.widget)));
    $setParent(w, this$static);
  }
}

function SimplePanel(){
  SimplePanel_0.call(this, ($clinit_DOM() , $createDivElement($doc)));
}

function SimplePanel_0(elem){
  $setElement_0(this, ($clinit_DOM() , elem));
}

defineClass(88, 432, $intern_28, SimplePanel);
_.iterator = function iterator_1(){
  return new SimplePanel$1(this);
}
;
_.remove = function remove_4(w){
  return $remove_1(this, w);
}
;
var Lcom_google_gwt_user_client_ui_SimplePanel_2_classLit = createForClass('com.google.gwt.user.client.ui', 'SimplePanel', 88);
function DisclosurePanel$ClickableHeader(this$0){
  var elem;
  this.this$01 = this$0;
  SimplePanel_0.call(this, ($clinit_DOM() , $createAnchorElement($doc)));
  elem = this.element;
  elem['href'] = 'javascript:void(0);';
  elem.style['display'] = 'block';
  this.eventsToSink == -1?sinkEvents(this.element, 1 | (this.element.__eventBits || 0)):(this.eventsToSink |= 1);
  this.element.className = 'header';
}

defineClass(377, 88, $intern_28, DisclosurePanel$ClickableHeader);
_.onBrowserEvent_0 = function onBrowserEvent_4(event_0){
  switch ($clinit_DOM() , $eventGetTypeInt(($clinit_DOMImpl() , event_0).type)) {
    case 1:
      event_0.preventDefault();
      $setOpen(this.this$01, !this.this$01.isOpen);
  }
}
;
var Lcom_google_gwt_user_client_ui_DisclosurePanel$ClickableHeader_2_classLit = createForClass('com.google.gwt.user.client.ui', 'DisclosurePanel/ClickableHeader', 377);
function $onUpdate_0(this$static, progress){
  var height, scrollHeight;
  scrollHeight = null.$_nullMethod().$_nullMethod();
  height = round_int(progress * scrollHeight);
  this$static.opening || (height = scrollHeight - height);
  height = $wnd.Math.max(height, 1);
  null.$_nullMethod().$_nullMethod().$_nullMethod();
  null.$_nullMethod().$_nullMethod().$_nullMethod();
}

function $setOpen_0(this$static, panel){
  $cancel(this$static);
  $setVisible(panel.contentWrapper, panel.isOpen);
  panel.isOpen && $setVisible(panel.contentWrapper.widget, true);
}

function DisclosurePanel$ContentAnimation(){
  Animation_0.call(this);
}

defineClass(378, 116, {}, DisclosurePanel$ContentAnimation);
_.onComplete = function onComplete_1(){
  this.opening || null.$_nullMethod();
  null.$_nullMethod().$_nullMethod().$_nullMethod();
}
;
_.onStart = function onStart_1(){
  $onUpdate_0(this, (1 + $wnd.Math.cos($intern_1)) / 2);
  if (this.opening) {
    null.$_nullMethod();
    null.$_nullMethod();
  }
}
;
_.onUpdate = function onUpdate_0(progress){
  $onUpdate_0(this, progress);
}
;
_.opening = false;
var Lcom_google_gwt_user_client_ui_DisclosurePanel$ContentAnimation_2_classLit = createForClass('com.google.gwt.user.client.ui', 'DisclosurePanel/ContentAnimation', 378);
function DisclosurePanel$DefaultHeader(this$0, openImage, closedImage, text_0){
  DisclosurePanel$DefaultHeader_0.call(this, this$0, new DisclosurePanel$DefaultHeader$2(closedImage, openImage), text_0);
}

function DisclosurePanel$DefaultHeader_0(this$0, imager, text_0){
  var imageTD, root, tbody, tr;
  this.this$01 = this$0;
  this.imager = imager;
  this.iconImage = new Image_0(imager.val$closedImage2);
  root = ($clinit_DOM() , $createTableElement($doc));
  tbody = $createTBodyElement($doc);
  tr = $createTRElement($doc);
  imageTD = $createTDElement($doc);
  this.labelTD = $createTDElement($doc);
  $setElement_0(this, root);
  $appendChild(root, resolve(tbody));
  $appendChild(tbody, resolve(tr));
  $appendChild(tr, resolve(imageTD));
  $appendChild(tr, resolve(this.labelTD));
  imageTD['align'] = 'center';
  imageTD['valign'] = 'middle';
  imageTD.style['width'] = $getWidth(this.iconImage) + 'px';
  $appendChild(imageTD, resolve($getElement(this.iconImage)));
  $setInnerText(this.labelTD, text_0);
  $addHandler_0(this$0, this, (!TYPE_2 && (TYPE_2 = new GwtEvent$Type) , TYPE_2));
  $addHandler_0(this$0, this, TYPE_1?TYPE_1:(TYPE_1 = new GwtEvent$Type));
  $updateImage(this.imager, this.this$01.isOpen, this.iconImage);
}

defineClass(166, 8, {413:1, 16:1, 459:1, 40:1, 12:1, 14:1, 13:1, 17:1, 9:1, 8:1}, DisclosurePanel$DefaultHeader);
_.onClose = function onClose(event_0){
  $updateImage(this.imager, this.this$01.isOpen, this.iconImage);
}
;
var Lcom_google_gwt_user_client_ui_DisclosurePanel$DefaultHeader_2_classLit = createForClass('com.google.gwt.user.client.ui', 'DisclosurePanel/DefaultHeader', 166);
function $updateImage(this$static, open_0, image){
  open_0?$setResource(image, this$static.val$openImage3):$setResource(image, this$static.val$closedImage2);
}

function DisclosurePanel$DefaultHeader$2(val$closedImage, val$openImage){
  this.val$closedImage2 = val$closedImage;
  this.val$openImage3 = val$openImage;
}

defineClass(379, 1, {}, DisclosurePanel$DefaultHeader$2);
var Lcom_google_gwt_user_client_ui_DisclosurePanel$DefaultHeader$2_2_classLit = createForClass('com.google.gwt.user.client.ui', 'DisclosurePanel/DefaultHeader/2', 379);
var disclosurePanelClosed, disclosurePanelOpen;
function $clinit_DisclosurePanel_DefaultImages_default_InlineClientBundleGenerator$disclosurePanelClosedInitializer(){
  $clinit_DisclosurePanel_DefaultImages_default_InlineClientBundleGenerator$disclosurePanelClosedInitializer = emptyMethod;
  disclosurePanelClosed = new ImageResourcePrototype(($clinit_UriUtils() , new SafeUriString(($clinit_LocaleInfo() , 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAnklEQVR4XmNgoDZITk4WQhcjCaSlpZ1JTU3tBdL86HJEAaDGS0D8H4hfpaenJ6PLEwRIBsDweSC2QVeHE2AxAIaXArEcunoMgMcAEP4GDJ+6wsJCTnR9cEDAABjeGBoayoyuFwwIGPCcYMDiMOAnKGqzsrJ40NVjACwGbAQmLhV0dTgBkgFXgc71QJcnCIAaDwOdm48zkAgBvFE0KAEAjDyRV4CcerkAAAAASUVORK5CYII='))), 16, 16);
}

function $clinit_DisclosurePanel_DefaultImages_default_InlineClientBundleGenerator$disclosurePanelOpenInitializer(){
  $clinit_DisclosurePanel_DefaultImages_default_InlineClientBundleGenerator$disclosurePanelOpenInitializer = emptyMethod;
  disclosurePanelOpen = new ImageResourcePrototype(($clinit_UriUtils() , new SafeUriString('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAoElEQVR4XmNgGD6gsLCQMy0t7TAQXyICn0lOThZCN4MhNTU1Hyj5nxAGqutF1wsGoaGhzEAFV9E1oOFXQMyPrhcO0tPTPbBogmOgfDK6HgwAVLgRXSMUn0dXixUAA0gFqPgnFgNs0NXiBKCAQtO8FF0NXpCVlcUD1PQcqvkbEMuhqyEIQAEGMgDomjp0OaIB0ICNoESGLk40AKUNdLHBBQAIRpFXGETgdQAAAABJRU5ErkJggg==')), 16, 16);
}

function $getText(this$static){
  return $getPropertyString(($clinit_DOM() , this$static.element), 'value');
}

function $getValue_0(this$static){
  try {
    return $getValueOrThrow(this$static);
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 101)) {
      return null;
    }
     else 
      throw toJs($e0);
  }
}

function $getValueOrThrow(this$static){
  var parseResult, text_0;
  text_0 = $getPropertyString(($clinit_DOM() , this$static.element), 'value');
  parseResult = this$static.parser.parse_0(text_0);
  if ($equals_1('', text_0)) {
    return null;
  }
  return parseResult;
}

function $setText(this$static, text_0){
  ($clinit_DOM() , this$static.element)['value'] = text_0 != null?text_0:'';
}

function $setValue(this$static, value_0){
  $setText(this$static, this$static.renderer.render_0(value_0));
}

function ValueBoxBase(elem, renderer, parser){
  $clinit_FocusWidget();
  FocusWidget.call(this, elem);
  $clinit_LocaleInfo();
  this.renderer = renderer;
  this.parser = parser;
}

defineClass(136, 112, $intern_20);
_.onBrowserEvent_0 = function onBrowserEvent_5(event_0){
  var type_0;
  type_0 = ($clinit_DOM() , $eventGetTypeInt(($clinit_DOMImpl() , event_0).type));
  (type_0 & 896) != 0?$onBrowserEvent_1(this, event_0):$onBrowserEvent_1(this, event_0);
}
;
_.onLoad = function onLoad_0(){
}
;
var Lcom_google_gwt_user_client_ui_ValueBoxBase_2_classLit = createForClass('com.google.gwt.user.client.ui', 'ValueBoxBase', 136);
function ValueBox(element, renderer, parser){
  ValueBoxBase.call(this, element, renderer, parser);
  $clinit_LocaleInfo();
}

defineClass(163, 136, $intern_20);
var Lcom_google_gwt_user_client_ui_ValueBox_2_classLit = createForClass('com.google.gwt.user.client.ui', 'ValueBox', 163);
function DoubleBox(){
  $clinit_FocusWidget();
  ValueBox.call(this, $createTextInputElement($doc), (!INSTANCE_1 && (INSTANCE_1 = new DoubleRenderer) , INSTANCE_1), (!INSTANCE_0 && (INSTANCE_0 = new DoubleParser) , INSTANCE_0));
}

defineClass(103, 163, $intern_20, DoubleBox);
var Lcom_google_gwt_user_client_ui_DoubleBox_2_classLit = createForClass('com.google.gwt.user.client.ui', 'DoubleBox', 103);
function $addCells(tbody, row, num){
  var i, rowElem, tdElement;
  rowElem = tbody.rows[row];
  for (i = 0; i < num; i++) {
    tdElement = $createTDElement($doc);
    rowElem.appendChild(tdElement);
  }
}

function $checkRowBounds_0(this$static, row){
  var rowSize;
  rowSize = $getDOMRowCount(this$static.bodyElem);
  if (row >= rowSize || row < 0) {
    throw toJs(new IndexOutOfBoundsException_0('Row index: ' + row + ', Row size: ' + rowSize));
  }
}

function $cleanCell(this$static, row, column, clearInnerHTML){
  var td;
  td = $getRawElement(this$static.cellFormatter, row, column);
  $internalClearCell(this$static, ($clinit_DOM() , td), clearInnerHTML);
  return td;
}

function $getDOMCellCount(tableBody, row){
  var rowElement;
  rowElement = tableBody.rows[row];
  return rowElement.cells.length;
}

function $getDOMRowCount(tbody){
  return ($clinit_DOM() , tbody).rows.length;
}

function $internalClearCell(this$static, td, clearInnerHTML){
  var maybeChild, widget;
  maybeChild = ($clinit_DOM() , $getFirstChildElement_0(($clinit_DOMImpl() , td)));
  widget = null;
  !!maybeChild && (widget = castTo($get(this$static.widgetMap, maybeChild), 8));
  if (widget) {
    $remove_2(this$static, widget);
    return true;
  }
   else {
    clearInnerHTML && (td.innerHTML = '' , undefined);
    return false;
  }
}

function $remove_2(this$static, widget){
  var elem;
  if (widget.parent_0 != this$static) {
    return false;
  }
  try {
    $setParent(widget, null);
  }
   finally {
    elem = ($clinit_DOM() , widget.element);
    $removeChild((null , $getParentElement_0(($clinit_DOMImpl() , elem))), elem);
    $removeByElement(this$static.widgetMap, elem);
  }
  return true;
}

function $setCellFormatter(this$static, cellFormatter){
  this$static.cellFormatter = cellFormatter;
}

function $setColumnFormatter(this$static, formatter){
  !!this$static.columnFormatter && (formatter.columnGroup = this$static.columnFormatter.columnGroup);
  this$static.columnFormatter = formatter;
  $prepareColumnGroup(this$static.columnFormatter);
}

function $setText_0(this$static, row, text_0){
  var td;
  $prepareCell(this$static, row, 0);
  td = $cleanCell(this$static, row, 0, false);
  $setInnerText_0(($clinit_DOMImpl() , td), text_0);
}

function $setWidget_0(this$static, row, widget){
  var td;
  $prepareCell(this$static, row, 1);
  td = $cleanCell(this$static, row, 1, true);
  $removeFromParent(widget);
  $put_0(this$static.widgetMap, widget);
  $clinit_DOM();
  $appendChild(td, resolve(widget.element));
  $setParent(widget, this$static);
}

defineClass(380, 432, $intern_28);
_.iterator = function iterator_2(){
  return new HTMLTable$1(this);
}
;
_.remove = function remove_5(widget){
  return $remove_2(this, widget);
}
;
var Lcom_google_gwt_user_client_ui_HTMLTable_2_classLit = createForClass('com.google.gwt.user.client.ui', 'HTMLTable', 380);
function $prepareCell(this$static, row, column){
  var cellCount, required;
  $prepareRow(this$static, row);
  if (column < 0) {
    throw toJs(new IndexOutOfBoundsException_0('Cannot create a column with a negative index: ' + column));
  }
  cellCount = ($checkRowBounds_0(this$static, row) , $getDOMCellCount(($clinit_DOM() , this$static.bodyElem), row));
  required = column + 1 - cellCount;
  required > 0 && $addCells(this$static.bodyElem, row, required);
}

function $prepareRow(this$static, row){
  var i, rowCount, tr;
  if (row < 0) {
    throw toJs(new IndexOutOfBoundsException_0('Cannot create a row with a negative index: ' + row));
  }
  rowCount = $getDOMRowCount(this$static.bodyElem);
  for (i = rowCount; i <= row; i++) {
    i != $getDOMRowCount(this$static.bodyElem) && $checkRowBounds_0(this$static, i);
    tr = ($clinit_DOM() , $createTRElement($doc));
    insertChild(this$static.bodyElem, tr, i);
  }
}

function FlexTable(){
  this.widgetMap = new ElementMapperImpl;
  this.tableElem = ($clinit_DOM() , $createTableElement($doc));
  this.bodyElem = $createTBodyElement($doc);
  $appendChild(this.tableElem, resolve(this.bodyElem));
  $setElement(this, this.tableElem);
  $setCellFormatter(this, new FlexTable$FlexCellFormatter(this));
  $setColumnFormatter(this, new HTMLTable$ColumnFormatter(this));
}

defineClass(122, 380, $intern_28, FlexTable);
var Lcom_google_gwt_user_client_ui_FlexTable_2_classLit = createForClass('com.google.gwt.user.client.ui', 'FlexTable', 122);
function $getCellElement(tbody, row, col){
  return tbody.rows[row].cells[col];
}

function $getRawElement(this$static, row, column){
  return $getCellElement(this$static.this$01.bodyElem, row, column);
}

function $setWidth_1(this$static){
  $prepareCell(this$static.this$01, 0, 0);
  this$static.this$01.bodyElem.rows[0].cells[0]['width'] = '220px';
}

defineClass(381, 1, {});
var Lcom_google_gwt_user_client_ui_HTMLTable$CellFormatter_2_classLit = createForClass('com.google.gwt.user.client.ui', 'HTMLTable/CellFormatter', 381);
function FlexTable$FlexCellFormatter(this$0){
  this.this$01 = this$0;
}

defineClass(382, 381, {}, FlexTable$FlexCellFormatter);
var Lcom_google_gwt_user_client_ui_FlexTable$FlexCellFormatter_2_classLit = createForClass('com.google.gwt.user.client.ui', 'FlexTable/FlexCellFormatter', 382);
function LabelBase(element){
  $setElement_0(this, ($clinit_DOM() , element));
  this.directionalTextHelper = new DirectionalTextHelper(this.element);
}

defineClass(135, 8, $intern_20);
var Lcom_google_gwt_user_client_ui_LabelBase_2_classLit = createForClass('com.google.gwt.user.client.ui', 'LabelBase', 135);
function Label(element){
  var lastArg;
  LabelBase.call(this, (lastArg = element , $equalsIgnoreCase('span', ($clinit_DOMImpl() , element).tagName) , lastArg));
}

defineClass(208, 135, $intern_20);
var Lcom_google_gwt_user_client_ui_Label_2_classLit = createForClass('com.google.gwt.user.client.ui', 'Label', 208);
function HTML(html){
  Label.call(this, $createDivElement($doc));
  ($clinit_DOM() , this.element).className = 'gwt-HTML';
  $setTextOrHtml(this.directionalTextHelper, html);
}

defineClass(111, 208, $intern_20, HTML);
var Lcom_google_gwt_user_client_ui_HTML_2_classLit = createForClass('com.google.gwt.user.client.ui', 'HTML', 111);
function $findNext(this$static){
  while (++this$static.nextIndex < this$static.widgetList.array.length) {
    if ($get_2(this$static.widgetList, this$static.nextIndex) != null) {
      return;
    }
  }
}

function $next(this$static){
  var result;
  if (this$static.nextIndex >= this$static.widgetList.array.length) {
    throw toJs(new NoSuchElementException);
  }
  result = castTo($get_2(this$static.widgetList, this$static.nextIndex), 8);
  this$static.lastIndex = this$static.nextIndex;
  $findNext(this$static);
  return result;
}

function HTMLTable$1(this$0){
  this.this$01 = this$0;
  this.widgetList = this.this$01.widgetMap.uiObjectList;
  $findNext(this);
}

defineClass(384, 1, {}, HTMLTable$1);
_.next_1 = function next_0(){
  return $next(this);
}
;
_.hasNext_0 = function hasNext(){
  return this.nextIndex < this.widgetList.array.length;
}
;
_.remove_0 = function remove_6(){
  var w;
  if (this.lastIndex < 0) {
    throw toJs(new IllegalStateException);
  }
  w = castTo($get_2(this.widgetList, this.lastIndex), 8);
  $removeFromParent(w);
  this.lastIndex = -1;
}
;
_.lastIndex = -1;
_.nextIndex = -1;
var Lcom_google_gwt_user_client_ui_HTMLTable$1_2_classLit = createForClass('com.google.gwt.user.client.ui', 'HTMLTable/1', 384);
function $prepareColumnGroup(this$static){
  if (!this$static.columnGroup) {
    this$static.columnGroup = ($clinit_DOM() , $createElement_0($doc, 'colgroup'));
    insertChild(this$static.this$01.tableElem, this$static.columnGroup, 0);
    $appendChild(this$static.columnGroup, resolve($createElement_0($doc, 'col')));
  }
}

function HTMLTable$ColumnFormatter(this$0){
  this.this$01 = this$0;
}

defineClass(383, 1, {}, HTMLTable$ColumnFormatter);
var Lcom_google_gwt_user_client_ui_HTMLTable$ColumnFormatter_2_classLit = createForClass('com.google.gwt.user.client.ui', 'HTMLTable/ColumnFormatter', 383);
defineClass(434, 1, {});
var Lcom_google_gwt_user_client_ui_HasHorizontalAlignment$AutoHorizontalAlignmentConstant_2_classLit = createForClass('com.google.gwt.user.client.ui', 'HasHorizontalAlignment/AutoHorizontalAlignmentConstant', 434);
function HasHorizontalAlignment$HorizontalAlignmentConstant(textAlignString){
  this.textAlignString = textAlignString;
}

defineClass(95, 434, {}, HasHorizontalAlignment$HorizontalAlignmentConstant);
var Lcom_google_gwt_user_client_ui_HasHorizontalAlignment$HorizontalAlignmentConstant_2_classLit = createForClass('com.google.gwt.user.client.ui', 'HasHorizontalAlignment/HorizontalAlignmentConstant', 95);
function HasVerticalAlignment$VerticalAlignmentConstant(verticalAlignString){
  this.verticalAlignString = verticalAlignString;
}

defineClass(108, 1, {}, HasVerticalAlignment$VerticalAlignmentConstant);
var Lcom_google_gwt_user_client_ui_HasVerticalAlignment$VerticalAlignmentConstant_2_classLit = createForClass('com.google.gwt.user.client.ui', 'HasVerticalAlignment/VerticalAlignmentConstant', 108);
function $add_2(this$static, w){
  var td, td_0;
  td = (td_0 = ($clinit_DOM() , $createTDElement($doc)) , $setCellHorizontalAlignment(td_0, this$static.horzAlign) , $setCellVerticalAlignment(td_0, this$static.vertAlign) , td_0);
  $appendChild(this$static.tableRow, resolve(td));
  $add(this$static, w, td);
}

function HorizontalPanel(){
  CellPanel.call(this);
  this.horzAlign = ($clinit_HasHorizontalAlignment() , ALIGN_DEFAULT);
  this.vertAlign = ($clinit_HasVerticalAlignment() , ALIGN_TOP);
  this.tableRow = ($clinit_DOM() , $createTRElement($doc));
  $appendChild(this.body_0, resolve(this.tableRow));
  this.table['cellSpacing'] = '0';
  this.table['cellPadding'] = '0';
}

defineClass(110, 134, $intern_28, HorizontalPanel);
_.remove = function remove_7(w){
  var removed, td;
  td = getParent(($clinit_DOM() , w.element));
  removed = $remove(this, w);
  removed && $removeChild(this.tableRow, td);
  return removed;
}
;
var Lcom_google_gwt_user_client_ui_HorizontalPanel_2_classLit = createForClass('com.google.gwt.user.client.ui', 'HorizontalPanel', 110);
function $clinit_Image(){
  $clinit_Image = emptyMethod;
  new HashMap;
}

function $changeState(this$static, newState){
  this$static.state = newState;
}

function $getWidth(this$static){
  return ($clinit_DOM() , this$static.element).width;
}

function $setResource(this$static, resource){
  $setUrl(this$static, resource.url_0, resource.width_0, resource.height_0);
}

function Image_0(resource){
  $clinit_Image();
  $changeState(this, new Image$UnclippedState(this, resource.url_0, resource.width_0, resource.height_0));
  ($clinit_DOM() , this.element).className = 'gwt-Image';
}

defineClass(160, 8, $intern_20, Image_0);
_.onBrowserEvent_0 = function onBrowserEvent_6(event_0){
  $clinit_DOM();
  $eventGetTypeInt(($clinit_DOMImpl() , event_0).type) == 32768 && !!this.state && (this.element['__gwtLastUnhandledEvent'] = '' , undefined);
  $onBrowserEvent_1(this, event_0);
}
;
_.onLoad = function onLoad_1(){
  $onLoad(this.state, this);
}
;
var Lcom_google_gwt_user_client_ui_Image_2_classLit = createForClass('com.google.gwt.user.client.ui', 'Image', 160);
function $onLoad(this$static, image){
  var unhandledEvent;
  unhandledEvent = $getPropertyString(($clinit_DOM() , image.element), '__gwtLastUnhandledEvent');
  $equals_1('load', unhandledEvent) && (this$static.syntheticEventCommand = new Image$State$1(this$static, image) , $scheduleDeferred(($clinit_SchedulerImpl() , INSTANCE), this$static.syntheticEventCommand));
}

defineClass(337, 1, {});
_.syntheticEventCommand = null;
var Lcom_google_gwt_user_client_ui_Image$State_2_classLit = createForClass('com.google.gwt.user.client.ui', 'Image/State', 337);
function Image$State$1(this$1, val$image){
  this.this$11 = this$1;
  this.val$image2 = val$image;
}

defineClass(338, 1, {}, Image$State$1);
_.execute_1 = function execute_9(){
  var evt;
  if (this.val$image2.state != this.this$11 || this != this.this$11.syntheticEventCommand) {
    return;
  }
  this.this$11.syntheticEventCommand = null;
  if (!this.val$image2.attached) {
    $getImageElement(this.val$image2)['__gwtLastUnhandledEvent'] = 'load';
    return;
  }
  evt = $createLoadEvent($doc);
  $dispatchEvent($getImageElement(this.val$image2), evt);
}
;
var Lcom_google_gwt_user_client_ui_Image$State$1_2_classLit = createForClass('com.google.gwt.user.client.ui', 'Image/State/1', 338);
function $getImageElement(image){
  return $clinit_DOM() , image.element;
}

function $setUrl(image, url_0, width_0, height){
  !!image.state && (($clinit_DOM() , image.element)['__gwtLastUnhandledEvent'] = '' , undefined);
  $setSrc(($clinit_DOM() , image.element), url_0.uri_0);
  $setWidth(image.element, width_0);
  $setHeight(image.element, height);
}

function Image$UnclippedState(image, url_0, width_0, height){
  $replaceElement(image, $createImageElement($doc));
  sinkEvents_0(($clinit_DOM() , image.element));
  image.eventsToSink == -1?sinkEvents(image.element, 133398655 | (image.element.__eventBits || 0)):(image.eventsToSink |= 133398655);
  !!image.state && (image.element['__gwtLastUnhandledEvent'] = '' , undefined);
  $setSrc(image.element, url_0.uri_0);
  $setWidth(image.element, width_0);
  $setHeight(image.element, height);
}

defineClass(117, 337, {}, Image$UnclippedState);
var Lcom_google_gwt_user_client_ui_Image$UnclippedState_2_classLit = createForClass('com.google.gwt.user.client.ui', 'Image/UnclippedState', 117);
function IntegerBox(){
  $clinit_FocusWidget();
  ValueBox.call(this, $createTextInputElement($doc), (!INSTANCE_3 && (INSTANCE_3 = new IntegerRenderer) , INSTANCE_3), (!INSTANCE_2 && (INSTANCE_2 = new IntegerParser) , INSTANCE_2));
}

defineClass(164, 163, $intern_20, IntegerBox);
var Lcom_google_gwt_user_client_ui_IntegerBox_2_classLit = createForClass('com.google.gwt.user.client.ui', 'IntegerBox', 164);
function $addItem(this$static, item_0){
  $insertItem(this$static, item_0, item_0, -1);
}

function $checkIndex(this$static, index_0){
  if (index_0 < 0 || index_0 >= $getOptions(($clinit_DOM() , this$static.element)).length) {
    throw toJs(new IndexOutOfBoundsException);
  }
}

function $getOptionText(option){
  var text_0;
  text_0 = option.text;
  ($clinit_DOMImpl() , option).hasAttribute('bidiwrapped') && text_0.length > 1 && (text_0 = $substring_0(text_0, 1, text_0.length - 1));
  return text_0;
}

function $getSelectedItemText(this$static){
  var index_0;
  index_0 = ($clinit_DOM() , this$static.element).selectedIndex;
  return index_0 == -1?null:($checkIndex(this$static, index_0) , $getOptionText($getOptions(this$static.element)[index_0]));
}

function $insertItem(this$static, item_0, value_0, index_0){
  var before, itemCount, option, select;
  select = ($clinit_DOM() , this$static.element);
  option = $createOptionElement($doc);
  option.text = item_0;
  option.removeAttribute('bidiwrapped');
  option.value = value_0;
  itemCount = ($clinit_DOMImpl() , select).options.length;
  (index_0 < 0 || index_0 > itemCount) && (index_0 = itemCount);
  if (index_0 == itemCount) {
    $selectAdd(select, option, null);
  }
   else {
    before = select.options[index_0];
    $selectAdd(select, option, before);
  }
}

function $setSelectedIndex_0(this$static, index_0){
  $setSelectedIndex(($clinit_DOM() , this$static.element), index_0);
}

function ListBox(){
  $clinit_FocusWidget();
  FocusWidget.call(this, $createSelectElement($doc));
  ($clinit_DOM() , this.element).className = 'gwt-ListBox';
}

defineClass(165, 112, $intern_20, ListBox);
var Lcom_google_gwt_user_client_ui_ListBox_2_classLit = createForClass('com.google.gwt.user.client.ui', 'ListBox', 165);
function $clinit_PotentialElement(){
  $clinit_PotentialElement = emptyMethod;
  declareShim();
}

function $setResolver(this$static, resolver){
  $clinit_PotentialElement();
  this$static.__gwt_resolve = buildResolveCallback(resolver);
}

function buildResolveCallback(resolver){
  return function(){
    this.__gwt_resolve = cannotResolveTwice;
    return resolver.resolvePotentialElement();
  }
  ;
}

function cannotResolveTwice(){
  throw 'A PotentialElement cannot be resolved twice.';
}

function declareShim(){
  var shim = function(){
  }
  ;
  shim.prototype = {className:'', clientHeight:0, clientWidth:0, dir:'', getAttribute:function(name_0, value_0){
    return this[name_0];
  }
  , href:'', id:'', lang:'', nodeType:1, removeAttribute:function(name_0, value_0){
    this[name_0] = undefined;
  }
  , setAttribute:function(name_0, value_0){
    this[name_0] = value_0;
  }
  , src:'', style:{}, title:''};
  $wnd.GwtPotentialElementShim = shim;
}

function $clinit_RootPanel(){
  $clinit_RootPanel = emptyMethod;
  maybeDetachCommand = new RootPanel$1;
  rootPanels = new HashMap;
  widgetsToDetach = new HashSet;
}

function RootPanel(elem){
  ComplexPanel.call(this);
  $setElement_0(this, ($clinit_DOM() , elem));
  $onAttach(this);
}

function detachNow(widget){
  $clinit_RootPanel();
  try {
    widget.onDetach();
  }
   finally {
    $remove_12(widgetsToDetach, widget);
  }
}

function detachWidgets(){
  $clinit_RootPanel();
  try {
    tryCommand(widgetsToDetach, maybeDetachCommand);
  }
   finally {
    $reset(widgetsToDetach.map_0);
    $reset(rootPanels);
  }
}

function get_0(){
  $clinit_RootPanel();
  var rp;
  rp = castTo($get_1(rootPanels, null), 93);
  if (rp) {
    return rp;
  }
  if ($size(rootPanels) == 0) {
    addCloseHandler(new RootPanel$2);
    $clinit_LocaleInfo();
  }
  rp = new RootPanel$DefaultRootPanel;
  $put_1(rootPanels, null, rp);
  $add_7(widgetsToDetach, rp);
  return rp;
}

defineClass(93, 177, $intern_29);
var maybeDetachCommand, rootPanels, widgetsToDetach;
var Lcom_google_gwt_user_client_ui_RootPanel_2_classLit = createForClass('com.google.gwt.user.client.ui', 'RootPanel', 93);
function RootPanel$1(){
}

defineClass(182, 1, {}, RootPanel$1);
_.execute_2 = function execute_10(w){
  w.isAttached() && w.onDetach();
}
;
var Lcom_google_gwt_user_client_ui_RootPanel$1_2_classLit = createForClass('com.google.gwt.user.client.ui', 'RootPanel/1', 182);
function RootPanel$2(){
}

defineClass(183, 1, {413:1, 40:1}, RootPanel$2);
_.onClose = function onClose_0(closeEvent){
  detachWidgets();
}
;
var Lcom_google_gwt_user_client_ui_RootPanel$2_2_classLit = createForClass('com.google.gwt.user.client.ui', 'RootPanel/2', 183);
function RootPanel$DefaultRootPanel(){
  RootPanel.call(this, $doc.body);
}

defineClass(181, 93, $intern_29, RootPanel$DefaultRootPanel);
var Lcom_google_gwt_user_client_ui_RootPanel$DefaultRootPanel_2_classLit = createForClass('com.google.gwt.user.client.ui', 'RootPanel/DefaultRootPanel', 181);
function $next_0(this$static){
  if (!this$static.hasElement || !this$static.this$01.widget) {
    throw toJs(new NoSuchElementException);
  }
  this$static.hasElement = false;
  return this$static.returned = this$static.this$01.widget;
}

function SimplePanel$1(this$0){
  this.this$01 = this$0;
  this.hasElement = !!this.this$01.widget;
}

defineClass(342, 1, {}, SimplePanel$1);
_.next_1 = function next_1(){
  return $next_0(this);
}
;
_.hasNext_0 = function hasNext_0(){
  return this.hasElement;
}
;
_.remove_0 = function remove_8(){
  !!this.returned && $remove_1(this.this$01, this.returned);
}
;
_.hasElement = false;
_.returned = null;
var Lcom_google_gwt_user_client_ui_SimplePanel$1_2_classLit = createForClass('com.google.gwt.user.client.ui', 'SimplePanel/1', 342);
function $clinit_TextBoxBase(){
  $clinit_TextBoxBase = emptyMethod;
  $clinit_FocusWidget();
  $clinit_ValueBoxBase$TextAlignment();
}

defineClass(210, 136, $intern_20);
var Lcom_google_gwt_user_client_ui_TextBoxBase_2_classLit = createForClass('com.google.gwt.user.client.ui', 'TextBoxBase', 210);
function TextBox(){
  $clinit_TextBoxBase();
  TextBox_0.call(this, $createTextInputElement($doc));
}

function TextBox_0(element){
  ValueBoxBase.call(this, element, (!INSTANCE_5 && (INSTANCE_5 = new PassthroughRenderer) , INSTANCE_5), (!INSTANCE_4 && (INSTANCE_4 = new PassthroughParser) , INSTANCE_4));
  ($clinit_DOM() , this.element).className = 'gwt-TextBox';
}

defineClass(96, 210, $intern_20, TextBox);
var Lcom_google_gwt_user_client_ui_TextBox_2_classLit = createForClass('com.google.gwt.user.client.ui', 'TextBox', 96);
function $clinit_ValueBoxBase$TextAlignment(){
  $clinit_ValueBoxBase$TextAlignment = emptyMethod;
  CENTER_0 = new ValueBoxBase$TextAlignment$1;
  JUSTIFY_0 = new ValueBoxBase$TextAlignment$2;
  LEFT_0 = new ValueBoxBase$TextAlignment$3;
  RIGHT_0 = new ValueBoxBase$TextAlignment$4;
}

function ValueBoxBase$TextAlignment(enum$name, enum$ordinal){
  Enum.call(this, enum$name, enum$ordinal);
}

function values_8(){
  $clinit_ValueBoxBase$TextAlignment();
  return stampJavaTypeInfo(getClassLiteralForArray(Lcom_google_gwt_user_client_ui_ValueBoxBase$TextAlignment_2_classLit, 1), $intern_2, 49, 0, [CENTER_0, JUSTIFY_0, LEFT_0, RIGHT_0]);
}

defineClass(49, 4, $intern_30);
var CENTER_0, JUSTIFY_0, LEFT_0, RIGHT_0;
var Lcom_google_gwt_user_client_ui_ValueBoxBase$TextAlignment_2_classLit = createForEnum('com.google.gwt.user.client.ui', 'ValueBoxBase/TextAlignment', 49, Ljava_lang_Enum_2_classLit, values_8);
function ValueBoxBase$TextAlignment$1(){
  ValueBoxBase$TextAlignment.call(this, 'CENTER', 0);
}

defineClass(211, 49, $intern_30, ValueBoxBase$TextAlignment$1);
var Lcom_google_gwt_user_client_ui_ValueBoxBase$TextAlignment$1_2_classLit = createForEnum('com.google.gwt.user.client.ui', 'ValueBoxBase/TextAlignment/1', 211, Lcom_google_gwt_user_client_ui_ValueBoxBase$TextAlignment_2_classLit, null);
function ValueBoxBase$TextAlignment$2(){
  ValueBoxBase$TextAlignment.call(this, 'JUSTIFY', 1);
}

defineClass(212, 49, $intern_30, ValueBoxBase$TextAlignment$2);
var Lcom_google_gwt_user_client_ui_ValueBoxBase$TextAlignment$2_2_classLit = createForEnum('com.google.gwt.user.client.ui', 'ValueBoxBase/TextAlignment/2', 212, Lcom_google_gwt_user_client_ui_ValueBoxBase$TextAlignment_2_classLit, null);
function ValueBoxBase$TextAlignment$3(){
  ValueBoxBase$TextAlignment.call(this, 'LEFT', 2);
}

defineClass(213, 49, $intern_30, ValueBoxBase$TextAlignment$3);
var Lcom_google_gwt_user_client_ui_ValueBoxBase$TextAlignment$3_2_classLit = createForEnum('com.google.gwt.user.client.ui', 'ValueBoxBase/TextAlignment/3', 213, Lcom_google_gwt_user_client_ui_ValueBoxBase$TextAlignment_2_classLit, null);
function ValueBoxBase$TextAlignment$4(){
  ValueBoxBase$TextAlignment.call(this, 'RIGHT', 3);
}

defineClass(214, 49, $intern_30, ValueBoxBase$TextAlignment$4);
var Lcom_google_gwt_user_client_ui_ValueBoxBase$TextAlignment$4_2_classLit = createForEnum('com.google.gwt.user.client.ui', 'ValueBoxBase/TextAlignment/4', 214, Lcom_google_gwt_user_client_ui_ValueBoxBase$TextAlignment_2_classLit, null);
function $add_3(this$static, w){
  var td, tr, td_0;
  tr = ($clinit_DOM() , $createTRElement($doc));
  td = (td_0 = $createTDElement($doc) , $setCellHorizontalAlignment(td_0, this$static.horzAlign) , $setCellVerticalAlignment(td_0, this$static.vertAlign) , td_0);
  $appendChild(tr, resolve(td));
  $appendChild(this$static.body_0, resolve(tr));
  $add(this$static, w, td);
}

function $setHorizontalAlignment(this$static, align_0){
  this$static.horzAlign = align_0;
}

function VerticalPanel(){
  CellPanel.call(this);
  this.horzAlign = ($clinit_HasHorizontalAlignment() , ALIGN_DEFAULT);
  this.vertAlign = ($clinit_HasVerticalAlignment() , ALIGN_TOP);
  ($clinit_DOM() , this.table)['cellSpacing'] = '0';
  this.table['cellPadding'] = '0';
}

defineClass(82, 134, $intern_28, VerticalPanel);
_.remove = function remove_9(w){
  var removed, td;
  td = getParent(($clinit_DOM() , w.element));
  removed = $remove(this, w);
  removed && $removeChild(this.body_0, $getParentElement_0(($clinit_DOMImpl() , td)));
  return removed;
}
;
var Lcom_google_gwt_user_client_ui_VerticalPanel_2_classLit = createForClass('com.google.gwt.user.client.ui', 'VerticalPanel', 82);
function $add_4(this$static, w){
  $insert(this$static, w, this$static.size_0);
}

function $get_0(this$static, index_0){
  if (index_0 < 0 || index_0 >= this$static.size_0) {
    throw toJs(new IndexOutOfBoundsException);
  }
  return this$static.array[index_0];
}

function $indexOf(this$static, w){
  var i;
  for (i = 0; i < this$static.size_0; ++i) {
    if (this$static.array[i] == w) {
      return i;
    }
  }
  return -1;
}

function $insert(this$static, w, beforeIndex){
  var i, i0, newArray;
  if (beforeIndex < 0 || beforeIndex > this$static.size_0) {
    throw toJs(new IndexOutOfBoundsException);
  }
  if (this$static.size_0 == this$static.array.length) {
    newArray = initUnidimensionalArray(Lcom_google_gwt_user_client_ui_Widget_2_classLit, $intern_2, 8, this$static.array.length * 2, 0, 1);
    for (i0 = 0; i0 < this$static.array.length; ++i0) {
      newArray[i0] = this$static.array[i0];
    }
    this$static.array = newArray;
  }
  ++this$static.size_0;
  for (i = this$static.size_0 - 1; i > beforeIndex; --i) {
    this$static.array[i] = this$static.array[i - 1];
  }
  this$static.array[beforeIndex] = w;
}

function $remove_3(this$static, index_0){
  var i;
  if (index_0 < 0 || index_0 >= this$static.size_0) {
    throw toJs(new IndexOutOfBoundsException);
  }
  --this$static.size_0;
  for (i = index_0; i < this$static.size_0; ++i) {
    this$static.array[i] = this$static.array[i + 1];
  }
  this$static.array[this$static.size_0] = null;
}

function $remove_4(this$static, w){
  var index_0;
  index_0 = $indexOf(this$static, w);
  if (index_0 == -1) {
    throw toJs(new NoSuchElementException);
  }
  $remove_3(this$static, index_0);
}

function WidgetCollection(parent_0){
  this.parent_0 = parent_0;
  this.array = initUnidimensionalArray(Lcom_google_gwt_user_client_ui_Widget_2_classLit, $intern_2, 8, 4, 0, 1);
}

defineClass(286, 1, {}, WidgetCollection);
_.iterator = function iterator_3(){
  return new WidgetCollection$WidgetIterator(this);
}
;
_.size_0 = 0;
var Lcom_google_gwt_user_client_ui_WidgetCollection_2_classLit = createForClass('com.google.gwt.user.client.ui', 'WidgetCollection', 286);
function $next_1(this$static){
  if (this$static.index_0 >= this$static.this$01.size_0) {
    throw toJs(new NoSuchElementException);
  }
  this$static.currentWidget = this$static.this$01.array[this$static.index_0];
  ++this$static.index_0;
  return this$static.currentWidget;
}

function $remove_5(this$static){
  if (!this$static.currentWidget) {
    throw toJs(new IllegalStateException);
  }
  this$static.this$01.parent_0.remove(this$static.currentWidget);
  --this$static.index_0;
  this$static.currentWidget = null;
}

function WidgetCollection$WidgetIterator(this$0){
  this.this$01 = this$0;
}

defineClass(113, 1, {}, WidgetCollection$WidgetIterator);
_.next_1 = function next_2(){
  return $next_1(this);
}
;
_.hasNext_0 = function hasNext_1(){
  return this.index_0 < this.this$01.size_0;
}
;
_.remove_0 = function remove_10(){
  $remove_5(this);
}
;
_.index_0 = 0;
var Lcom_google_gwt_user_client_ui_WidgetCollection$WidgetIterator_2_classLit = createForClass('com.google.gwt.user.client.ui', 'WidgetCollection/WidgetIterator', 113);
function copyWidgetArray(widgets){
  var clone, i;
  clone = initUnidimensionalArray(Lcom_google_gwt_user_client_ui_Widget_2_classLit, $intern_2, 8, widgets.length, 0, 1);
  for (i = 0; i < widgets.length; i++) {
    clone[i] = widgets[i];
  }
  return clone;
}

function createWidgetIterator(container, contained){
  return new WidgetIterators$1(contained, container);
}

function $gotoNextIndex(this$static){
  ++this$static.index_0;
  while (this$static.index_0 < this$static.val$contained1.length) {
    if (this$static.val$contained1[this$static.index_0]) {
      return;
    }
    ++this$static.index_0;
  }
}

function $next_2(this$static){
  var w;
  if (this$static.index_0 >= this$static.val$contained1.length) {
    throw toJs(new NoSuchElementException);
  }
  this$static.last = this$static.index_0;
  w = this$static.val$contained1[this$static.index_0];
  $gotoNextIndex(this$static);
  return w;
}

function WidgetIterators$1(val$contained, val$container){
  this.val$contained1 = val$contained;
  this.val$container2 = val$container;
  this.widgets = this.val$contained1;
  $gotoNextIndex(this);
}

defineClass(401, 1, {}, WidgetIterators$1);
_.next_1 = function next_3(){
  return $next_2(this);
}
;
_.hasNext_0 = function hasNext_2(){
  return this.index_0 < this.val$contained1.length;
}
;
_.remove_0 = function remove_11(){
  if (this.last < 0) {
    throw toJs(new IllegalStateException);
  }
  if (!this.widgetsWasCopied) {
    this.widgets = copyWidgetArray(this.widgets);
    this.widgetsWasCopied = true;
  }
  $remove_0(this.val$container2, this.val$contained1[this.last]);
  this.last = -1;
}
;
_.index_0 = -1;
_.last = -1;
_.widgetsWasCopied = false;
var Lcom_google_gwt_user_client_ui_WidgetIterators$1_2_classLit = createForClass('com.google.gwt.user.client.ui', 'WidgetIterators/1', 401);
function $clinit_ClippedImageImpl(){
  $clinit_ClippedImageImpl = emptyMethod;
  clearImage = ($clinit_UriUtils() , new SafeUriString(getModuleBaseURL() + 'clear.cache.gif'));
}

function $getSafeHtml(url_0, left, top_0, width_0, height){
  var builder;
  builder = new SafeStylesBuilder;
  $append($append($append(builder, new SafeStylesString('width:' + width_0 + ($clinit_Style$Unit() , 'px') + ';')), new SafeStylesString('height:' + height + 'px' + ';')), new SafeStylesString('background:' + ('url(' + url_0.uri_0 + ') ' + 'no-repeat ' + (-left + 'px ') + (-top_0 + 'px')) + ';'));
  return !template_0 && (template_0 = new ClippedImageImpl_TemplateImpl) , $image(clearImage, new SafeStylesString((new SafeStylesString(builder.sb.string)).css));
}

var clearImage, template_0;
function $image(arg0, arg1){
  var sb;
  sb = new StringBuilder;
  sb.string += "<img src='";
  $append_4(sb, htmlEscape(arg0.uri_0));
  sb.string += "' style='";
  $append_4(sb, htmlEscape(arg1.css));
  sb.string += "' border='0'>";
  return new OnlyToBeUsedInGeneratedCodeStringBlessedAsSafeHtml(sb.string);
}

function ClippedImageImpl_TemplateImpl(){
}

defineClass(355, 1, {}, ClippedImageImpl_TemplateImpl);
var Lcom_google_gwt_user_client_ui_impl_ClippedImageImpl_1TemplateImpl_2_classLit = createForClass('com.google.gwt.user.client.ui.impl', 'ClippedImageImpl_TemplateImpl', 355);
function $clinit_ClippedImagePrototype(){
  $clinit_ClippedImagePrototype = emptyMethod;
  $clinit_ClippedImageImpl();
}

function ClippedImagePrototype(url_0, left, top_0, width_0, height){
  $clinit_ClippedImagePrototype();
  this.url_0 = url_0;
  this.left_0 = left;
  this.top_0 = top_0;
  this.width_0 = width_0;
  this.height_0 = height;
}

defineClass(411, 456, {}, ClippedImagePrototype);
_.height_0 = 0;
_.left_0 = 0;
_.top_0 = 0;
_.url_0 = null;
_.width_0 = 0;
var Lcom_google_gwt_user_client_ui_impl_ClippedImagePrototype_2_classLit = createForClass('com.google.gwt.user.client.ui.impl', 'ClippedImagePrototype', 411);
function $clinit_FocusImpl(){
  $clinit_FocusImpl = emptyMethod;
  implPanel = new FocusImplSafari;
  implWidget = implPanel?new FocusImpl:implPanel;
}

function $getTabIndex_0(elem){
  return $getTabIndex(($clinit_DOMImpl() , elem));
}

function FocusImpl(){
}

defineClass(305, 1, {}, FocusImpl);
_.setAccessKey = function setAccessKey(elem, key){
  elem.accessKey = String.fromCharCode(key);
}
;
var implPanel, implWidget;
var Lcom_google_gwt_user_client_ui_impl_FocusImpl_2_classLit = createForClass('com.google.gwt.user.client.ui.impl', 'FocusImpl', 305);
defineClass(451, 305, {});
_.setAccessKey = function setAccessKey_0(elem, key){
  elem.firstChild.accessKey = String.fromCharCode(key);
}
;
var Lcom_google_gwt_user_client_ui_impl_FocusImplStandard_2_classLit = createForClass('com.google.gwt.user.client.ui.impl', 'FocusImplStandard', 451);
function FocusImplSafari(){
}

defineClass(324, 451, {}, FocusImplSafari);
var Lcom_google_gwt_user_client_ui_impl_FocusImplSafari_2_classLit = createForClass('com.google.gwt.user.client.ui.impl', 'FocusImplSafari', 324);
function assertCompileTimeUserAgent(){
  var runtimeValue;
  runtimeValue = $getRuntimeValue();
  if (!$equals_1('safari', runtimeValue)) {
    throw toJs(new UserAgentAsserter$UserAgentAssertionError(runtimeValue));
  }
}

function Error_0(message, cause){
  Throwable.call(this, message, cause);
}

defineClass(67, 6, $intern_31);
var Ljava_lang_Error_2_classLit = createForClass('java.lang', 'Error', 67);
defineClass(38, 67, $intern_31);
var Ljava_lang_AssertionError_2_classLit = createForClass('java.lang', 'AssertionError', 38);
function UserAgentAsserter$UserAgentAssertionError(runtimeValue){
  Error_0.call(this, 'Possible problem with your *.gwt.xml module file.\nThe compile time user.agent value (safari) does not match the runtime user.agent value (' + runtimeValue + ').\n' + 'Expect more errors.' == null?'null':toString_8('Possible problem with your *.gwt.xml module file.\nThe compile time user.agent value (safari) does not match the runtime user.agent value (' + runtimeValue + ').\n' + 'Expect more errors.'), instanceOf('Possible problem with your *.gwt.xml module file.\nThe compile time user.agent value (safari) does not match the runtime user.agent value (' + runtimeValue + ').\n' + 'Expect more errors.', 6)?castTo('Possible problem with your *.gwt.xml module file.\nThe compile time user.agent value (safari) does not match the runtime user.agent value (' + runtimeValue + ').\n' + 'Expect more errors.', 6):null);
}

defineClass(168, 38, $intern_31, UserAgentAsserter$UserAgentAssertionError);
var Lcom_google_gwt_useragent_client_UserAgentAsserter$UserAgentAssertionError_2_classLit = createForClass('com.google.gwt.useragent.client', 'UserAgentAsserter/UserAgentAssertionError', 168);
function $getRuntimeValue(){
  var ua = navigator.userAgent.toLowerCase();
  var docMode = $doc.documentMode;
  if (function(){
    return ua.indexOf('webkit') != -1;
  }
  ())
    return 'safari';
  if (function(){
    return ua.indexOf('gecko') != -1 || docMode >= 11;
  }
  ())
    return 'gecko1_8';
  return 'unknown';
}

function CellPreviewEvent(nativeEvent, context, isCellEditing, isSelectionHandled){
  this.nativeEvent = nativeEvent;
  this.context = context;
  this.isCellEditing = isCellEditing;
  this.isSelectionHandled = isSelectionHandled;
}

function fire_2(source, nativeEvent, context, isCellEditing, isSelectionHandled){
  var event_0;
  event_0 = new CellPreviewEvent(nativeEvent, context, isCellEditing, isSelectionHandled);
  !!TYPE_7 && !!source.handlerManager && $fireEvent(source.handlerManager, event_0);
  return event_0;
}

defineClass(224, 439, {}, CellPreviewEvent);
_.dispatch = function dispatch_7(handler){
  castTo(handler, 167).onCellPreview(this);
}
;
_.getAssociatedType_0 = function getAssociatedType_21(){
  return TYPE_7;
}
;
_.getAssociatedType = function getAssociatedType_20(){
  return TYPE_7;
}
;
_.isCanceled = false;
_.isCellEditing = false;
_.isSelectionHandled = false;
var TYPE_7;
var Lcom_google_gwt_view_client_CellPreviewEvent_2_classLit = createForClass('com.google.gwt.view.client', 'CellPreviewEvent', 224);
function DefaultSelectionEventManager(){
}

defineClass(351, 1, $intern_22, DefaultSelectionEventManager);
_.onCellPreview = function onCellPreview_1(event_0){
  if (event_0.isCellEditing || event_0.isSelectionHandled) {
    return;
  }
  return;
}
;
var Lcom_google_gwt_view_client_DefaultSelectionEventManager_2_classLit = createForClass('com.google.gwt.view.client', 'DefaultSelectionEventManager', 351);
function Range_0(start_0, length_0){
  this.start_0 = start_0;
  this.length_0 = length_0;
}

defineClass(36, 1, {36:1, 3:1}, Range_0);
_.equals_0 = function equals_6(o){
  var r;
  if (!instanceOf(o, 36)) {
    return false;
  }
  r = castTo(o, 36);
  return this.start_0 == r.start_0 && this.length_0 == r.length_0;
}
;
_.hashCode_1 = function hashCode_8(){
  return this.length_0 * 31 ^ this.start_0;
}
;
_.toString_0 = function toString_13(){
  return 'Range(' + this.start_0 + ',' + this.length_0 + ')';
}
;
_.length_0 = 0;
_.start_0 = 0;
var Lcom_google_gwt_view_client_Range_2_classLit = createForClass('com.google.gwt.view.client', 'Range', 36);
function $clearOnReadyStateChange(this$static){
  this$static.onreadystatechange = function(){
  }
  ;
}

function $open(this$static, httpMethod, url_0){
  this$static.open(httpMethod, url_0, true);
}

function $setOnReadyStateChange(this$static, handler){
  var _this = this$static;
  this$static.onreadystatechange = $entry(function(){
    handler.onReadyStateChange(_this);
  }
  );
}

function $setRequestHeader(this$static, header, value_0){
  this$static.setRequestHeader(header, value_0);
}

function $removeHandler(this$static){
  $doRemove(this$static.this$01, this$static.val$type2, this$static.val$source3, this$static.val$handler4);
}

function SimpleEventBus$1(this$0, val$type, val$handler){
  this.this$01 = this$0;
  this.val$type2 = val$type;
  this.val$source3 = null;
  this.val$handler4 = val$handler;
}

defineClass(283, 1, {}, SimpleEventBus$1);
var Lcom_google_web_bindery_event_shared_SimpleEventBus$1_2_classLit = createForClass('com.google.web.bindery.event.shared', 'SimpleEventBus/1', 283);
function SimpleEventBus$2(this$0, val$type, val$handler){
  this.this$01 = this$0;
  this.val$type2 = val$type;
  this.val$source3 = null;
  this.val$handler4 = val$handler;
}

defineClass(284, 1, {415:1}, SimpleEventBus$2);
_.execute_1 = function execute_11(){
  $doAddNow(this.this$01, this.val$type2, this.val$source3, this.val$handler4);
}
;
var Lcom_google_web_bindery_event_shared_SimpleEventBus$2_2_classLit = createForClass('com.google.web.bindery.event.shared', 'SimpleEventBus/2', 284);
function SimpleEventBus$3(this$0, val$type, val$source, val$handler){
  this.this$01 = this$0;
  this.val$type2 = val$type;
  this.val$source3 = val$source;
  this.val$handler4 = val$handler;
}

defineClass(285, 1, {415:1}, SimpleEventBus$3);
_.execute_1 = function execute_12(){
  $doRemoveNow(this.this$01, this.val$type2, this.val$source3, this.val$handler4);
}
;
var Lcom_google_web_bindery_event_shared_SimpleEventBus$3_2_classLit = createForClass('com.google.web.bindery.event.shared', 'SimpleEventBus/3', 285);
function $setAge(this$static, age){
  this$static.age = age;
}

function $setCustomerId(this$static, customerId){
  this$static.customerId = customerId;
}

function $setInsuranceCoverageAmount(this$static, insuranceCoverageAmount){
  this$static.insuranceCoverageAmount = insuranceCoverageAmount;
}

function $setInsurancePolicyType(this$static, insurancePolicyType){
  this$static.insurancePolicyType = insurancePolicyType;
}

function $setMonthlyInsurancePremium(this$static, monthlyInsurancePremium){
  this$static.monthlyInsurancePremium = monthlyInsurancePremium;
}

function $setMonthlyPensionContribution(this$static, monthlyPensionContribution){
  this$static.monthlyPensionContribution = monthlyPensionContribution;
}

function $setName(this$static, name_0){
  this$static.name_0 = name_0;
}

function $setNomineeName(this$static, nomineeName){
  this$static.nomineeName = nomineeName;
}

function $setPensionForecast(this$static, pensionForecast){
  this$static.pensionForecast = pensionForecast;
}

function $setPensionPlanType(this$static, pensionPlanType){
  this$static.pensionPlanType = pensionPlanType;
}

function $setRetirementAge(this$static, retirementAge){
  this$static.retirementAge = retirementAge;
}

function CustomerDTO(){
}

defineClass(21, 1, {21:1, 3:1}, CustomerDTO);
var Lcom_imps_common_dto_CustomerDTO_2_classLit = createForClass('com.imps.common.dto', 'CustomerDTO', 21);
function deserialize_14(streamReader, instance){
  deserialize_4(streamReader, instance);
}

function instantiate_12(streamReader){
  var size_0;
  size_0 = streamReader.results[--streamReader.index_0];
  return initUnidimensionalArray(Lcom_imps_common_dto_CustomerDTO_2_classLit, $intern_2, 21, size_0, 0, 1);
}

function deserialize_15(streamReader, instance){
  setAge(instance, castTo($readObject(streamReader), 30));
  setCustomerId(instance, castTo($readObject(streamReader), 61));
  setCustomerType(instance, castTo($readObject(streamReader), 70));
  setInsuranceCoverageAmount(instance, castToDouble($readObject(streamReader)));
  setInsurancePolicyType(instance, castTo($readObject(streamReader), 55));
  setMonthlyInsurancePremium(instance, castToDouble($readObject(streamReader)));
  setMonthlyPensionContribution(instance, castToDouble($readObject(streamReader)));
  setName(instance, $getString_0(streamReader, streamReader.results[--streamReader.index_0]));
  setNomineeName(instance, $getString_0(streamReader, streamReader.results[--streamReader.index_0]));
  setPensionForecast(instance, castToDouble($readObject(streamReader)));
  setPensionPlanType(instance, castTo($readObject(streamReader), 56));
  setRetirementAge(instance, castTo($readObject(streamReader), 30));
}

function instantiate_13(streamReader){
  return new CustomerDTO;
}

function serialize_5(streamWriter, instance){
  $writeObject(streamWriter, instance.age);
  $writeObject(streamWriter, instance.customerId);
  $writeObject(streamWriter, instance.customerType);
  $writeObject(streamWriter, instance.insuranceCoverageAmount);
  $writeObject(streamWriter, instance.insurancePolicyType);
  $writeObject(streamWriter, instance.monthlyInsurancePremium);
  $writeObject(streamWriter, instance.monthlyPensionContribution);
  $writeString(streamWriter, instance.name_0);
  $writeString(streamWriter, instance.nomineeName);
  $writeObject(streamWriter, instance.pensionForecast);
  $writeObject(streamWriter, instance.pensionPlanType);
  $writeObject(streamWriter, instance.retirementAge);
}

function setAge(instance, value_0){
  instance.age = value_0;
}

function setCustomerId(instance, value_0){
  instance.customerId = value_0;
}

function setCustomerType(instance, value_0){
  instance.customerType = value_0;
}

function setInsuranceCoverageAmount(instance, value_0){
  instance.insuranceCoverageAmount = value_0;
}

function setInsurancePolicyType(instance, value_0){
  instance.insurancePolicyType = value_0;
}

function setMonthlyInsurancePremium(instance, value_0){
  instance.monthlyInsurancePremium = value_0;
}

function setMonthlyPensionContribution(instance, value_0){
  instance.monthlyPensionContribution = value_0;
}

function setName(instance, value_0){
  instance.name_0 = value_0;
}

function setNomineeName(instance, value_0){
  instance.nomineeName = value_0;
}

function setPensionForecast(instance, value_0){
  instance.pensionForecast = value_0;
}

function setPensionPlanType(instance, value_0){
  instance.pensionPlanType = value_0;
}

function setRetirementAge(instance, value_0){
  instance.retirementAge = value_0;
}

function $clinit_CustomerType(){
  $clinit_CustomerType = emptyMethod;
  INSURANCE_ONLY = new CustomerType('INSURANCE_ONLY', 0);
  PENSION_ONLY = new CustomerType('PENSION_ONLY', 1);
  INSURANCE_AND_PENSION = new CustomerType('INSURANCE_AND_PENSION', 2);
}

function CustomerType(enum$name, enum$ordinal){
  Enum.call(this, enum$name, enum$ordinal);
}

function values_9(){
  $clinit_CustomerType();
  return stampJavaTypeInfo(getClassLiteralForArray(Lcom_imps_common_enums_CustomerType_2_classLit, 1), $intern_2, 70, 0, [INSURANCE_ONLY, PENSION_ONLY, INSURANCE_AND_PENSION]);
}

defineClass(70, 4, {70:1, 3:1, 5:1, 4:1}, CustomerType);
var INSURANCE_AND_PENSION, INSURANCE_ONLY, PENSION_ONLY;
var Lcom_imps_common_enums_CustomerType_2_classLit = createForEnum('com.imps.common.enums', 'CustomerType', 70, Ljava_lang_Enum_2_classLit, values_9);
function deserialize_16(streamReader, instance){
}

function instantiate_14(streamReader){
  var ordinal, values;
  ordinal = streamReader.results[--streamReader.index_0];
  values = ($clinit_CustomerType() , stampJavaTypeInfo(getClassLiteralForArray(Lcom_imps_common_enums_CustomerType_2_classLit, 1), $intern_2, 70, 0, [INSURANCE_ONLY, PENSION_ONLY, INSURANCE_AND_PENSION]));
  return values[ordinal];
}

function serialize_6(streamWriter, instance){
  $writeInt(streamWriter, instance.ordinal);
}

function $clinit_InsurancePolicyType(){
  $clinit_InsurancePolicyType = emptyMethod;
  NONE_1 = new InsurancePolicyType('NONE', 0);
  HEALTH = new InsurancePolicyType('HEALTH', 1);
  LIFE = new InsurancePolicyType('LIFE', 2);
  AUTO = new InsurancePolicyType('AUTO', 3);
}

function InsurancePolicyType(enum$name, enum$ordinal){
  Enum.call(this, enum$name, enum$ordinal);
}

function valueOf_0(name_0){
  $clinit_InsurancePolicyType();
  return valueOf(($clinit_InsurancePolicyType$Map() , $MAP), name_0);
}

function values_10(){
  $clinit_InsurancePolicyType();
  return stampJavaTypeInfo(getClassLiteralForArray(Lcom_imps_common_enums_InsurancePolicyType_2_classLit, 1), $intern_2, 55, 0, [NONE_1, HEALTH, LIFE, AUTO]);
}

defineClass(55, 4, {55:1, 3:1, 5:1, 4:1}, InsurancePolicyType);
var AUTO, HEALTH, LIFE, NONE_1;
var Lcom_imps_common_enums_InsurancePolicyType_2_classLit = createForEnum('com.imps.common.enums', 'InsurancePolicyType', 55, Ljava_lang_Enum_2_classLit, values_10);
function $clinit_InsurancePolicyType$Map(){
  $clinit_InsurancePolicyType$Map = emptyMethod;
  $MAP = createValueOfMap(($clinit_InsurancePolicyType() , stampJavaTypeInfo(getClassLiteralForArray(Lcom_imps_common_enums_InsurancePolicyType_2_classLit, 1), $intern_2, 55, 0, [NONE_1, HEALTH, LIFE, AUTO])));
}

var $MAP;
function deserialize_17(streamReader, instance){
}

function instantiate_15(streamReader){
  var ordinal, values;
  ordinal = streamReader.results[--streamReader.index_0];
  values = ($clinit_InsurancePolicyType() , stampJavaTypeInfo(getClassLiteralForArray(Lcom_imps_common_enums_InsurancePolicyType_2_classLit, 1), $intern_2, 55, 0, [NONE_1, HEALTH, LIFE, AUTO]));
  return values[ordinal];
}

function serialize_7(streamWriter, instance){
  $writeInt(streamWriter, instance.ordinal);
}

function $clinit_PensionPlanType(){
  $clinit_PensionPlanType = emptyMethod;
  NONE_2 = new PensionPlanType('NONE', 0);
  BASIC = new PensionPlanType('BASIC', 1);
  GROWTH = new PensionPlanType('GROWTH', 2);
  RETIREMENT_PLUS = new PensionPlanType('RETIREMENT_PLUS', 3);
}

function PensionPlanType(enum$name, enum$ordinal){
  Enum.call(this, enum$name, enum$ordinal);
}

function valueOf_1(name_0){
  $clinit_PensionPlanType();
  return valueOf(($clinit_PensionPlanType$Map() , $MAP_0), name_0);
}

function values_11(){
  $clinit_PensionPlanType();
  return stampJavaTypeInfo(getClassLiteralForArray(Lcom_imps_common_enums_PensionPlanType_2_classLit, 1), $intern_2, 56, 0, [NONE_2, BASIC, GROWTH, RETIREMENT_PLUS]);
}

defineClass(56, 4, {56:1, 3:1, 5:1, 4:1}, PensionPlanType);
var BASIC, GROWTH, NONE_2, RETIREMENT_PLUS;
var Lcom_imps_common_enums_PensionPlanType_2_classLit = createForEnum('com.imps.common.enums', 'PensionPlanType', 56, Ljava_lang_Enum_2_classLit, values_11);
function $clinit_PensionPlanType$Map(){
  $clinit_PensionPlanType$Map = emptyMethod;
  $MAP_0 = createValueOfMap(($clinit_PensionPlanType() , stampJavaTypeInfo(getClassLiteralForArray(Lcom_imps_common_enums_PensionPlanType_2_classLit, 1), $intern_2, 56, 0, [NONE_2, BASIC, GROWTH, RETIREMENT_PLUS])));
}

var $MAP_0;
function deserialize_18(streamReader, instance){
}

function instantiate_16(streamReader){
  var ordinal, values;
  ordinal = streamReader.results[--streamReader.index_0];
  values = ($clinit_PensionPlanType() , stampJavaTypeInfo(getClassLiteralForArray(Lcom_imps_common_enums_PensionPlanType_2_classLit, 1), $intern_2, 56, 0, [NONE_2, BASIC, GROWTH, RETIREMENT_PLUS]));
  return values[ordinal];
}

function serialize_8(streamWriter, instance){
  $writeInt(streamWriter, instance.ordinal);
}

function $clinit_CustomerRpcService_Proxy(){
  $clinit_CustomerRpcService_Proxy = emptyMethod;
  SERIALIZER = new CustomerRpcService_TypeSerializer;
}

function $createCustomer(this$static, customerDTO, customerDTOAsyncCallback){
  var ex, helper, streamWriter;
  helper = new RemoteServiceProxy$ServiceHelper(this$static, 'createCustomer');
  try {
    streamWriter = $start_0(helper, 1);
    $append_0(streamWriter, '' + $addString(streamWriter, 'com.imps.common.dto.CustomerDTO/1948421975'));
    $writeObject(streamWriter, customerDTO);
    $finish_1(helper, customerDTOAsyncCallback, ($clinit_RequestCallbackAdapter$ResponseReader() , OBJECT));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 45)) {
      ex = $e0;
      alert_0(ex.detailMessage);
    }
     else 
      throw toJs($e0);
  }
}

function $deleteCustomer(this$static, customerId, callback){
  var ex, helper, streamWriter;
  helper = new RemoteServiceProxy$ServiceHelper(this$static, 'deleteCustomer');
  try {
    streamWriter = $start_0(helper, 1);
    $append_0(streamWriter, '' + $addString(streamWriter, 'java.lang.Long/4227064769'));
    $writeObject(streamWriter, customerId);
    $finish_1(helper, callback, ($clinit_RequestCallbackAdapter$ResponseReader() , VOID));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 45)) {
      ex = $e0;
      alert_0(ex.detailMessage);
    }
     else 
      throw toJs($e0);
  }
}

function $getAllCustomers(this$static, customerDTOList){
  var helper;
  helper = new RemoteServiceProxy$ServiceHelper(this$static, 'getAllCustomers');
  try {
    $start_0(helper, 0);
    $finish_1(helper, customerDTOList, ($clinit_RequestCallbackAdapter$ResponseReader() , OBJECT));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 45)) {
      $wnd.alert('Unable to load customers');
    }
     else 
      throw toJs($e0);
  }
}

function $getCustomerById(this$static, customerId, customerIdAsync){
  var ex, helper, streamWriter;
  helper = new RemoteServiceProxy$ServiceHelper(this$static, 'getCustomerById');
  try {
    streamWriter = $start_0(helper, 1);
    $append_0(streamWriter, '' + $addString(streamWriter, 'java.lang.Long/4227064769'));
    $writeObject(streamWriter, customerId);
    $finish_1(helper, customerIdAsync, ($clinit_RequestCallbackAdapter$ResponseReader() , OBJECT));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 45)) {
      ex = $e0;
      customerIdAsync.onFailure(ex);
    }
     else 
      throw toJs($e0);
  }
}

function $getMonthlyInsurancePremium(this$static, insurancePolicyType, age, insuranceCoverageAmount, callback){
  var ex, helper, streamWriter;
  helper = new RemoteServiceProxy$ServiceHelper(this$static, 'getMonthlyInsurancePremium');
  try {
    streamWriter = $start_0(helper, 3);
    $append_0(streamWriter, '' + $addString(streamWriter, 'com.imps.common.enums.InsurancePolicyType/160135049'));
    $append_0(streamWriter, '' + $addString(streamWriter, 'java.lang.Integer/3438268394'));
    $append_0(streamWriter, '' + $addString(streamWriter, 'java.lang.Double/858496421'));
    $writeObject(streamWriter, insurancePolicyType);
    $writeObject(streamWriter, age);
    $writeObject(streamWriter, insuranceCoverageAmount);
    $finish_1(helper, callback, ($clinit_RequestCallbackAdapter$ResponseReader() , OBJECT));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 45)) {
      ex = $e0;
      alert_0(ex.detailMessage);
    }
     else 
      throw toJs($e0);
  }
}

function $getPensionForecast(this$static, pensionPlanType, monthlyPensionContribution, age, retirementAge, callback){
  var ex, helper, streamWriter;
  helper = new RemoteServiceProxy$ServiceHelper(this$static, 'getPensionForecast');
  try {
    streamWriter = $start_0(helper, 4);
    $append_0(streamWriter, '' + $addString(streamWriter, 'com.imps.common.enums.PensionPlanType/2401314501'));
    $append_0(streamWriter, '' + $addString(streamWriter, 'java.lang.Double/858496421'));
    $append_0(streamWriter, '' + $addString(streamWriter, 'java.lang.Integer/3438268394'));
    $append_0(streamWriter, '' + $addString(streamWriter, 'java.lang.Integer/3438268394'));
    $writeObject(streamWriter, pensionPlanType);
    $writeObject(streamWriter, monthlyPensionContribution);
    $writeObject(streamWriter, age);
    $writeObject(streamWriter, retirementAge);
    $finish_1(helper, callback, ($clinit_RequestCallbackAdapter$ResponseReader() , OBJECT));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 45)) {
      ex = $e0;
      alert_0(ex.detailMessage);
    }
     else 
      throw toJs($e0);
  }
}

function $updateCustomer(this$static, customerDTO, customerDTOAsyncCallback){
  var ex, helper, streamWriter;
  helper = new RemoteServiceProxy$ServiceHelper(this$static, 'updateCustomer');
  try {
    streamWriter = $start_0(helper, 1);
    $append_0(streamWriter, '' + $addString(streamWriter, 'com.imps.common.dto.CustomerDTO/1948421975'));
    $writeObject(streamWriter, customerDTO);
    $finish_1(helper, customerDTOAsyncCallback, ($clinit_RequestCallbackAdapter$ResponseReader() , OBJECT));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 45)) {
      ex = $e0;
      alert_0(ex.detailMessage);
    }
     else 
      throw toJs($e0);
  }
}

function CustomerRpcService_Proxy(){
  $clinit_CustomerRpcService_Proxy();
  RemoteServiceProxy.call(this, getModuleBaseURL(), SERIALIZER);
}

defineClass(142, 233, {}, CustomerRpcService_Proxy);
var SERIALIZER;
var Lcom_ipms_web_service_CustomerRpcService_1Proxy_2_classLit = createForClass('com.ipms.web.service', 'CustomerRpcService_Proxy', 142);
function $clinit_CustomerRpcService_TypeSerializer(){
  var result, result_0;
  $clinit_CustomerRpcService_TypeSerializer = emptyMethod;
  methodMapNative_0 = (result = {} , result['com.google.gwt.user.client.rpc.IncompatibleRemoteServiceException/3936916533'] = [instantiate, deserialize, serialize] , result['com.google.gwt.user.client.rpc.RpcTokenException/2345075298'] = [instantiate_0, deserialize_0] , result['com.google.gwt.user.client.rpc.XsrfToken/4254043109'] = [undefined, undefined, serialize_0] , result['com.imps.common.dto.CustomerDTO/1948421975'] = [instantiate_13, deserialize_15, serialize_5] , result['[Lcom.imps.common.dto.CustomerDTO;/3796687560'] = [instantiate_12, deserialize_14] , result['com.imps.common.enums.CustomerType/3683575450'] = [instantiate_14, deserialize_16, serialize_6] , result['com.imps.common.enums.InsurancePolicyType/160135049'] = [instantiate_15, deserialize_17, serialize_7] , result['com.imps.common.enums.PensionPlanType/2401314501'] = [instantiate_16, deserialize_18, serialize_8] , result['java.lang.Double/858496421'] = [instantiate_1, deserialize_1, serialize_1] , result['java.lang.Integer/3438268394'] = [instantiate_2, deserialize_2, serialize_2] , result['java.lang.Long/4227064769'] = [instantiate_3, deserialize_3, serialize_3] , result['java.lang.String/2004016611'] = [instantiate_4, deserialize_5, serialize_4] , result['java.util.ArrayList/4159755760'] = [instantiate_5, deserialize_6] , result['java.util.Arrays$ArrayList/2507071751'] = [instantiate_6, deserialize_7] , result['java.util.Collections$EmptyList/4157118744'] = [instantiate_7, deserialize_9] , result['java.util.Collections$SingletonList/1586180994'] = [instantiate_8, deserialize_10] , result['java.util.LinkedList/3953877921'] = [instantiate_9, deserialize_11] , result['java.util.Stack/1346942793'] = [instantiate_10, deserialize_12] , result['java.util.Vector/3057315478'] = [instantiate_11, deserialize_13] , result);
  signatureMapNative_0 = (result_0 = [] , result_0[getObjectIdentityHashCode(Lcom_google_gwt_user_client_rpc_IncompatibleRemoteServiceException_2_classLit)] = 'com.google.gwt.user.client.rpc.IncompatibleRemoteServiceException/3936916533' , result_0[getObjectIdentityHashCode(Lcom_google_gwt_user_client_rpc_RpcTokenException_2_classLit)] = 'com.google.gwt.user.client.rpc.RpcTokenException/2345075298' , result_0[getObjectIdentityHashCode(Lcom_google_gwt_user_client_rpc_XsrfToken_2_classLit)] = 'com.google.gwt.user.client.rpc.XsrfToken/4254043109' , result_0[getObjectIdentityHashCode(Lcom_imps_common_dto_CustomerDTO_2_classLit)] = 'com.imps.common.dto.CustomerDTO/1948421975' , result_0[getObjectIdentityHashCode(getClassLiteralForArray(Lcom_imps_common_dto_CustomerDTO_2_classLit, 1))] = '[Lcom.imps.common.dto.CustomerDTO;/3796687560' , result_0[getObjectIdentityHashCode(Lcom_imps_common_enums_CustomerType_2_classLit)] = 'com.imps.common.enums.CustomerType/3683575450' , result_0[getObjectIdentityHashCode(Lcom_imps_common_enums_InsurancePolicyType_2_classLit)] = 'com.imps.common.enums.InsurancePolicyType/160135049' , result_0[getObjectIdentityHashCode(Lcom_imps_common_enums_PensionPlanType_2_classLit)] = 'com.imps.common.enums.PensionPlanType/2401314501' , result_0[getObjectIdentityHashCode(Ljava_lang_Double_2_classLit)] = 'java.lang.Double/858496421' , result_0[getObjectIdentityHashCode(Ljava_lang_Integer_2_classLit)] = 'java.lang.Integer/3438268394' , result_0[getObjectIdentityHashCode(Ljava_lang_Long_2_classLit)] = 'java.lang.Long/4227064769' , result_0[getObjectIdentityHashCode(Ljava_lang_String_2_classLit)] = 'java.lang.String/2004016611' , result_0[getObjectIdentityHashCode(Ljava_util_ArrayList_2_classLit)] = 'java.util.ArrayList/4159755760' , result_0[getObjectIdentityHashCode(Ljava_util_Arrays$ArrayList_2_classLit)] = 'java.util.Arrays$ArrayList/2507071751' , result_0[getObjectIdentityHashCode(Ljava_util_Collections$EmptyList_2_classLit)] = 'java.util.Collections$EmptyList/4157118744' , result_0[getObjectIdentityHashCode(Ljava_util_Collections$SingletonList_2_classLit)] = 'java.util.Collections$SingletonList/1586180994' , result_0[getObjectIdentityHashCode(Ljava_util_LinkedList_2_classLit)] = 'java.util.LinkedList/3953877921' , result_0[getObjectIdentityHashCode(Ljava_util_Stack_2_classLit)] = 'java.util.Stack/1346942793' , result_0[getObjectIdentityHashCode(Ljava_util_Vector_2_classLit)] = 'java.util.Vector/3057315478' , result_0);
}

function CustomerRpcService_TypeSerializer(){
  $clinit_CustomerRpcService_TypeSerializer();
  SerializerBase.call(this, methodMapNative_0, signatureMapNative_0);
}

defineClass(296, 295, {}, CustomerRpcService_TypeSerializer);
var methodMapNative_0, signatureMapNative_0;
var Lcom_ipms_web_service_CustomerRpcService_1TypeSerializer_2_classLit = createForClass('com.ipms.web.service', 'CustomerRpcService_TypeSerializer', 296);
function $buildPensionPanel(this$static){
  var content_0, table;
  table = new FlexTable;
  this$static.pensionPanel = new DisclosurePanel_0('Pension Details');
  $addItem(this$static.pensionTypeListBox, 'NONE');
  $addItem(this$static.pensionTypeListBox, 'BASIC');
  $addItem(this$static.pensionTypeListBox, 'GROWTH');
  $addItem(this$static.pensionTypeListBox, 'RETIREMENT_PLUS');
  $setEnabled(this$static.pensionForecastBox, false);
  $setText_0(table, 0, 'Pension Plan Type');
  $setWidget_0(table, 0, this$static.pensionTypeListBox);
  $setText_0(table, 1, 'Monthly Pension Contribution');
  $setWidget_0(table, 1, this$static.monthlyPensionContributionTextBox);
  $setText_0(table, 2, 'Retirement Age');
  $setWidget_0(table, 2, this$static.retirementAgeTextBox);
  $setText_0(table, 3, 'Pension Forecast');
  $setWidget_0(table, 3, this$static.pensionForecastBox);
  content_0 = new VerticalPanel;
  content_0.table['cellSpacing'] = 10;
  $add_3(content_0, table);
  $add_3(content_0, this$static.pensionForecastButton);
  $setOpen(this$static.pensionPanel, true);
  $setContent(this$static.pensionPanel, content_0);
  $addDomHandler(this$static.pensionTypeListBox, new AbstractCustomerView$lambda$4$Type(this$static), ($clinit_ChangeEvent() , $clinit_ChangeEvent() , TYPE));
  $add_3(this$static.root, this$static.pensionPanel);
}

function $calculateMonthlyInsurancePremium(this$static){
  if (!$validateInsurancePanelDetails(this$static)) {
    return;
  }
  $getMonthlyInsurancePremium(this$static.customerRpcServiceAsync, valueOf_0($getSelectedItemText(this$static.insurancePolicyTypeListBox)), castTo($getValue_0(this$static.ageBox), 30), castToDouble($getValue_0(this$static.insuranceCoverageAmount)), new AbstractCustomerView$1(this$static));
}

function $calculatePensionForecast(this$static){
  if (!$validatePensionPanelDetails(this$static)) {
    return;
  }
  $getPensionForecast(this$static.customerRpcServiceAsync, valueOf_1($getSelectedItemText(this$static.pensionTypeListBox)), castToDouble($getValue_0(this$static.monthlyPensionContributionTextBox)), castTo($getValue_0(this$static.ageBox), 30), castTo($getValue_0(this$static.retirementAgeTextBox), 30), new AbstractCustomerView$2(this$static));
}

function $createDTO(this$static){
  var customerDTO;
  customerDTO = new CustomerDTO;
  $setName(customerDTO, $getText(this$static.nameTextBox));
  $setAge(customerDTO, castTo($getValue_0(this$static.ageBox), 30));
  $setInsurancePolicyType(customerDTO, valueOf_0($getSelectedItemText(this$static.insurancePolicyTypeListBox)));
  $setInsuranceCoverageAmount(customerDTO, castToDouble($getValue_0(this$static.insuranceCoverageAmount)));
  $setMonthlyInsurancePremium(customerDTO, castToDouble($getValue_0(this$static.monthlyInsurancePremiumAmount)));
  $setPensionPlanType(customerDTO, valueOf_1($getSelectedItemText(this$static.pensionTypeListBox)));
  $setMonthlyPensionContribution(customerDTO, castToDouble($getValue_0(this$static.monthlyPensionContributionTextBox)));
  $setPensionForecast(customerDTO, castToDouble($getValue_0(this$static.pensionForecastBox)));
  $setRetirementAge(customerDTO, castTo($getValue_0(this$static.retirementAgeTextBox), 30));
  $setNomineeName(customerDTO, $getText(this$static.nomineeNameTextBox));
  return customerDTO;
}

function $lambda$3(this$static){
  var currentType;
  currentType = $getSelectedItemText(this$static.insurancePolicyTypeListBox);
  if (!$equals_1('NONE', currentType)) {
    $setValue(this$static.insuranceCoverageAmount, 0);
    $setValue(this$static.monthlyInsurancePremiumAmount, 0);
  }
}

function $lambda$4(this$static){
  var currentType;
  currentType = $getSelectedItemText(this$static.pensionTypeListBox);
  if (!$equals_1('NONE', currentType)) {
    $setValue(this$static.monthlyPensionContributionTextBox, 0);
    $setValue(this$static.pensionForecastBox, 0);
  }
}

function $populate(this$static, result){
  $setText(this$static.nameTextBox, result.name_0);
  $setValue(this$static.ageBox, result.age);
  $setText(this$static.nomineeNameTextBox, result.nomineeName);
  !!result.insurancePolicyType && $setSelectedIndex_0(this$static.insurancePolicyTypeListBox, result.insurancePolicyType.ordinal);
  $setValue(this$static.insuranceCoverageAmount, result.insuranceCoverageAmount);
  $setValue(this$static.monthlyInsurancePremiumAmount, result.monthlyInsurancePremium);
  !!result.pensionPlanType && $setSelectedIndex_0(this$static.pensionTypeListBox, result.pensionPlanType.ordinal);
  $setValue(this$static.monthlyPensionContributionTextBox, result.monthlyPensionContribution);
  $setValue(this$static.retirementAgeTextBox, result.retirementAge);
  $setValue(this$static.pensionForecastBox, result.pensionForecast);
  $setEnabled(this$static.monthlyInsurancePremiumAmount, false);
  $setEnabled(this$static.pensionForecastBox, false);
  $setEnabled(this$static.nameTextBox, false);
  $setEnabled(this$static.ageBox, false);
  $setEnabled(this$static.retirementAgeTextBox, false);
  if (!result.customerType) {
    return;
  }
  switch (result.customerType.ordinal) {
    case 0:
      $setVisible(this$static.insurancePanel, true);
      $setVisible(this$static.pensionPanel, false);
      break;
    case 1:
      $setVisible(this$static.insurancePanel, false);
      $setVisible(this$static.pensionPanel, true);
      break;
    case 2:
      $setVisible(this$static.insurancePanel, true);
      $setVisible(this$static.pensionPanel, true);
  }
}

function $validateCustomerDetails(this$static){
  var noInsuranceSelected, noPensionSelected;
  if ($trim($getText(this$static.nameTextBox)).length == 0) {
    $wnd.alert('Name is required');
    return false;
  }
  if ($getValue_0(this$static.ageBox) == null) {
    $wnd.alert('Age is required');
    return false;
  }
  if (castTo($getValue_0(this$static.ageBox), 30).value_0 < 18) {
    $wnd.alert('Age must be greater than or equal to 18');
    return false;
  }
  noInsuranceSelected = $equals_1($getSelectedItemText(this$static.insurancePolicyTypeListBox), 'NONE');
  noPensionSelected = $equals_1($getSelectedItemText(this$static.pensionTypeListBox), 'NONE');
  if (noInsuranceSelected && noPensionSelected) {
    $wnd.alert('Please select either a valid insurance policy type or pension plan type');
    return false;
  }
  return true;
}

function $validateInsurancePanelDetails(this$static){
  if ($equals_1($getSelectedItemText(this$static.insurancePolicyTypeListBox), 'NONE')) {
    $wnd.alert('Please select a valid Insurance Policy Type');
    return false;
  }
  if ($getValue_0(this$static.insuranceCoverageAmount) == null) {
    $wnd.alert('Insurance Coverage Amount is required');
    return false;
  }
  if ($doubleValue(castToDouble($getValue_0(this$static.insuranceCoverageAmount))) < 10000) {
    $wnd.alert('Insurance Coverage amount must be greater than 10000.0');
    return false;
  }
  return true;
}

function $validatePensionPanelDetails(this$static){
  if ($equals_1($getSelectedItemText(this$static.pensionTypeListBox), 'NONE')) {
    $wnd.alert('Please select a valid Pension Plan Type');
    return false;
  }
  if ($getValue_0(this$static.retirementAgeTextBox) == null) {
    $wnd.alert('Please Enter Retirement Age');
    return false;
  }
  if (castTo($getValue_0(this$static.retirementAgeTextBox), 30).value_0 <= 50) {
    $wnd.alert('Retirement age must be above 50 years of age');
    return false;
  }
  if ($getValue_0(this$static.monthlyPensionContributionTextBox) == null) {
    $wnd.alert('Monthly Pension Contribution is required');
    return false;
  }
  if ($doubleValue(castToDouble($getValue_0(this$static.monthlyPensionContributionTextBox))) < 1000) {
    $wnd.alert('Minimum Monthly Pension contribution should be 1000.0');
    return false;
  }
  return true;
}

function AbstractCustomerView(heading){
  var table, panel, table_0, content_0;
  this.customerRpcServiceAsync = new CustomerRpcService_Proxy;
  this.root = new VerticalPanel;
  this.nameTextBox = new TextBox;
  this.ageBox = new IntegerBox;
  this.nomineeNameTextBox = new TextBox;
  this.insurancePolicyTypeListBox = new ListBox;
  this.insuranceCoverageAmount = new DoubleBox;
  this.monthlyInsurancePremiumAmount = new DoubleBox;
  this.pensionTypeListBox = new ListBox;
  this.monthlyPensionContributionTextBox = new DoubleBox;
  this.retirementAgeTextBox = new IntegerBox;
  this.pensionForecastBox = new DoubleBox;
  this.premiumButton = new Button('Calculate Premium');
  this.pensionForecastButton = new Button('Calculate Forecast');
  this.cancelButton = new Button('Cancel');
  this.insurancePanel = new DisclosurePanel_0('Insurance Details');
  this.pensionPanel = new DisclosurePanel_0('Pension Details');
  $setWidth_0(this.root, '100%');
  this.root.table['cellSpacing'] = 20;
  $setHorizontalAlignment(this.root, ($clinit_HasHorizontalAlignment() , ALIGN_CENTER));
  $add_3(this.root, new HTML('<h2>' + heading + '<\/h2>'));
  table = new FlexTable;
  panel = new DisclosurePanel_0('Customer Details');
  $setText_0(table, 0, 'Name');
  $setWidget_0(table, 0, this.nameTextBox);
  $setText_0(table, 1, 'Age');
  $setWidget_0(table, 1, this.ageBox);
  $setText_0(table, 2, 'Nominee Name');
  $setWidget_0(table, 2, this.nomineeNameTextBox);
  $setWidth_0(this.nameTextBox, '215px');
  $setWidth_0(this.ageBox, '215px');
  $setWidth_0(this.nomineeNameTextBox, '215px');
  $setWidth_1(table.cellFormatter);
  $setOpen(panel, true);
  $setContent(panel, table);
  $add_3(this.root, panel);
  table_0 = new FlexTable;
  this.insurancePanel = new DisclosurePanel_0('Insurance Details');
  $addItem(this.insurancePolicyTypeListBox, 'NONE');
  $addItem(this.insurancePolicyTypeListBox, 'HEALTH');
  $addItem(this.insurancePolicyTypeListBox, 'LIFE');
  $addItem(this.insurancePolicyTypeListBox, 'AUTO');
  $setEnabled(this.monthlyInsurancePremiumAmount, false);
  $setText_0(table_0, 0, 'Insurance Policy Type');
  $setWidget_0(table_0, 0, this.insurancePolicyTypeListBox);
  $setText_0(table_0, 1, 'Insurance Coverage Amount');
  $setWidget_0(table_0, 1, this.insuranceCoverageAmount);
  $setText_0(table_0, 2, 'Monthly Insurance Premium');
  $setWidget_0(table_0, 2, this.monthlyInsurancePremiumAmount);
  content_0 = new VerticalPanel;
  content_0.table['cellSpacing'] = 10;
  $add_3(content_0, table_0);
  $add_3(content_0, this.premiumButton);
  $setOpen(this.insurancePanel, true);
  $setContent(this.insurancePanel, content_0);
  $addDomHandler(this.insurancePolicyTypeListBox, new AbstractCustomerView$lambda$3$Type(this), ($clinit_ChangeEvent() , $clinit_ChangeEvent() , TYPE));
  $add_3(this.root, this.insurancePanel);
  $buildPensionPanel(this);
  $addDomHandler(this.cancelButton, new AbstractCustomerView$lambda$0$Type, ($clinit_ClickEvent() , $clinit_ClickEvent() , TYPE_0));
  $addDomHandler(this.premiumButton, new AbstractCustomerView$lambda$1$Type(this), (null , TYPE_0));
  $addDomHandler(this.pensionForecastButton, new AbstractCustomerView$lambda$2$Type(this), (null , TYPE_0));
}

defineClass(162, 433, $intern_21);
var Lcom_ipms_web_ui_AbstractCustomerView_2_classLit = createForClass('com.ipms.web.ui', 'AbstractCustomerView', 162);
function $onSuccess(this$static, result){
  $setValue(this$static.this$01.monthlyInsurancePremiumAmount, result);
}

function AbstractCustomerView$1(this$0){
  this.this$01 = this$0;
}

defineClass(368, 1, {}, AbstractCustomerView$1);
_.onSuccess = function onSuccess(result){
  $onSuccess(this, castToDouble(result));
}
;
_.onFailure = function onFailure(caught){
  alert_0(caught.getMessage());
}
;
var Lcom_ipms_web_ui_AbstractCustomerView$1_2_classLit = createForClass('com.ipms.web.ui', 'AbstractCustomerView/1', 368);
function $onSuccess_0(this$static, result){
  $setValue(this$static.this$01.pensionForecastBox, result);
}

function AbstractCustomerView$2(this$0){
  this.this$01 = this$0;
}

defineClass(369, 1, {}, AbstractCustomerView$2);
_.onSuccess = function onSuccess_0(result){
  $onSuccess_0(this, castToDouble(result));
}
;
_.onFailure = function onFailure_0(caught){
  alert_0(caught.getMessage());
}
;
var Lcom_ipms_web_ui_AbstractCustomerView$2_2_classLit = createForClass('com.ipms.web.ui', 'AbstractCustomerView/2', 369);
function AbstractCustomerView$lambda$0$Type(){
}

defineClass(365, 1, $intern_32, AbstractCustomerView$lambda$0$Type);
_.onClick = function onClick(arg0){
  $clinit_RootPanel();
  $clear_0(get_0());
  $add_0(get_0(), new Dashboard);
}
;
var Lcom_ipms_web_ui_AbstractCustomerView$lambda$0$Type_2_classLit = createForClass('com.ipms.web.ui', 'AbstractCustomerView/lambda$0$Type', 365);
function AbstractCustomerView$lambda$1$Type($$outer_0){
  this.$$outer_0 = $$outer_0;
}

defineClass(366, 1, $intern_32, AbstractCustomerView$lambda$1$Type);
_.onClick = function onClick_0(arg0){
  $calculateMonthlyInsurancePremium(this.$$outer_0);
}
;
var Lcom_ipms_web_ui_AbstractCustomerView$lambda$1$Type_2_classLit = createForClass('com.ipms.web.ui', 'AbstractCustomerView/lambda$1$Type', 366);
function AbstractCustomerView$lambda$2$Type($$outer_0){
  this.$$outer_0 = $$outer_0;
}

defineClass(367, 1, $intern_32, AbstractCustomerView$lambda$2$Type);
_.onClick = function onClick_1(arg0){
  $calculatePensionForecast(this.$$outer_0);
}
;
var Lcom_ipms_web_ui_AbstractCustomerView$lambda$2$Type_2_classLit = createForClass('com.ipms.web.ui', 'AbstractCustomerView/lambda$2$Type', 367);
function AbstractCustomerView$lambda$3$Type($$outer_0){
  this.$$outer_0 = $$outer_0;
}

defineClass(370, 1, $intern_33, AbstractCustomerView$lambda$3$Type);
_.onChange = function onChange(arg0){
  $lambda$3(this.$$outer_0);
}
;
var Lcom_ipms_web_ui_AbstractCustomerView$lambda$3$Type_2_classLit = createForClass('com.ipms.web.ui', 'AbstractCustomerView/lambda$3$Type', 370);
function AbstractCustomerView$lambda$4$Type($$outer_0){
  this.$$outer_0 = $$outer_0;
}

defineClass(371, 1, $intern_33, AbstractCustomerView$lambda$4$Type);
_.onChange = function onChange_0(arg0){
  $lambda$4(this.$$outer_0);
}
;
var Lcom_ipms_web_ui_AbstractCustomerView$lambda$4$Type_2_classLit = createForClass('com.ipms.web.ui', 'AbstractCustomerView/lambda$4$Type', 371);
function $saveCustomer(this$static){
  var customerDTO;
  if (!$validateCustomerDetails(this$static)) {
    return;
  }
  customerDTO = $createDTO(this$static);
  $createCustomer(this$static.customerRpcServiceAsync, customerDTO, new CreateCustomerView$1);
}

function CreateCustomerView(){
  var panel;
  AbstractCustomerView.call(this, 'Create Customer');
  this.saveButton = new Button('Save');
  panel = new HorizontalPanel;
  panel.table['cellSpacing'] = 15;
  $addStyleName(this.saveButton, 'save-btn');
  $addStyleName(this.cancelButton, 'cancel-btn');
  $add_2(panel, this.saveButton);
  $add_2(panel, this.cancelButton);
  $add_3(this.root, panel);
  $addDomHandler(this.saveButton, new CreateCustomerView$lambda$0$Type(this), ($clinit_ClickEvent() , $clinit_ClickEvent() , TYPE_0));
  $initWidget(this, this.root);
}

defineClass(362, 162, $intern_21, CreateCustomerView);
var Lcom_ipms_web_ui_CreateCustomerView_2_classLit = createForClass('com.ipms.web.ui', 'CreateCustomerView', 362);
function CreateCustomerView$1(){
}

defineClass(364, 1, {}, CreateCustomerView$1);
_.onSuccess = function onSuccess_1(result){
  castTo(result, 21);
  $wnd.alert('Customer added successfully');
  $clinit_RootPanel();
  $clear_0(get_0());
  $add_0(get_0(), new Dashboard);
}
;
_.onFailure = function onFailure_1(caught){
  alert_0(caught.getMessage());
}
;
var Lcom_ipms_web_ui_CreateCustomerView$1_2_classLit = createForClass('com.ipms.web.ui', 'CreateCustomerView/1', 364);
function CreateCustomerView$lambda$0$Type($$outer_0){
  this.$$outer_0 = $$outer_0;
}

defineClass(363, 1, $intern_32, CreateCustomerView$lambda$0$Type);
_.onClick = function onClick_2(arg0){
  $saveCustomer(this.$$outer_0);
}
;
var Lcom_ipms_web_ui_CreateCustomerView$lambda$0$Type_2_classLit = createForClass('com.ipms.web.ui', 'CreateCustomerView/lambda$0$Type', 363);
function $createColumns(this$static){
  var ageColumn, ageColumn0, customerTypeColumn, idColumn, insuranceCoverageAmount, insurancePolicyTypeColumn, monthlyInsurancePremiumColumn, monthlyPensionContributionColumn, nameColumn, nameColumn0, pensionForecastColumn, pensionPlanTypeColumn, editColumn, deleteColumn;
  idColumn = new Dashboard$13(new TextCell);
  $addColumn(this$static.table, idColumn, 'ID');
  customerTypeColumn = new Dashboard$10(new TextCell);
  $addColumn(this$static.table, customerTypeColumn, 'Customer Type');
  nameColumn0 = new Dashboard$12(new TextCell);
  $addColumn(this$static.table, nameColumn0, 'Name');
  ageColumn0 = new Dashboard$11(new TextCell);
  $addColumn(this$static.table, ageColumn0, 'Age');
  insurancePolicyTypeColumn = new Dashboard$9(new TextCell);
  $addColumn(this$static.table, insurancePolicyTypeColumn, 'Insurance Policy Type');
  insuranceCoverageAmount = new Dashboard$8(new TextCell);
  $addColumn(this$static.table, insuranceCoverageAmount, 'Insurance Coverage Amount');
  monthlyInsurancePremiumColumn = new Dashboard$7(new TextCell);
  $addColumn(this$static.table, monthlyInsurancePremiumColumn, 'Monthly Insurance Premium');
  pensionPlanTypeColumn = new Dashboard$6(new TextCell);
  $addColumn(this$static.table, pensionPlanTypeColumn, 'Pension Plan Type ');
  monthlyPensionContributionColumn = new Dashboard$5(new TextCell);
  $addColumn(this$static.table, monthlyPensionContributionColumn, 'Monthly Pension Contribution ');
  pensionForecastColumn = new Dashboard$4(new TextCell);
  $addColumn(this$static.table, pensionForecastColumn, 'Pension Forecast');
  ageColumn = new Dashboard$3(new TextCell);
  $addColumn(this$static.table, ageColumn, 'Retirement Age');
  nameColumn = new Dashboard$2(new TextCell);
  $addColumn(this$static.table, nameColumn, 'Nominee Name');
  editColumn = new Dashboard$14(new ButtonCell);
  $setFieldUpdater(editColumn, new Dashboard$lambda$3$Type);
  $addColumn(this$static.table, editColumn, '');
  deleteColumn = new Dashboard$15(new ButtonCell);
  $setFieldUpdater(deleteColumn, new Dashboard$lambda$4$Type(this$static));
  $addColumn(this$static.table, deleteColumn, '');
}

function $lambda$1(this$static){
  var customerId, value_0;
  value_0 = $trim($getText(this$static.searchBox));
  if (value_0.length == 0) {
    $getAllCustomers(this$static.serviceAsync, new Dashboard$17(this$static));
    return;
  }
  try {
    customerId = valueOf_4(__parseAndValidateLong(value_0));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 24)) {
      $wnd.alert('Please enter a valid Employee ID');
      return;
    }
     else 
      throw toJs($e0);
  }
  $getCustomerById(this$static.serviceAsync, customerId, new Dashboard$1(this$static));
}

function $lambda$2(this$static){
  $setText(this$static.searchBox, '');
  $getAllCustomers(this$static.serviceAsync, new Dashboard$17(this$static));
}

function $lambda$4_0(this$static, customer_1){
  var confirm_0, confirm_1;
  confirm_0 = $wnd.confirm('Delete Customer?');
  confirm_0 && $deleteCustomer(this$static.serviceAsync, customer_1.customerId, new Dashboard$16(this$static, customer_1));
}

function $loadCustomers(this$static){
  $getAllCustomers(this$static.serviceAsync, new Dashboard$17(this$static));
}

function Dashboard(){
  var searchPanel;
  this.root = new VerticalPanel;
  this.addCustomerButton = new Button('Add Customer');
  this.table = new CellTable;
  this.serviceAsync = new CustomerRpcService_Proxy;
  this.searchBox = new TextBox;
  this.searchButton = new Button('Search');
  this.showAllButton = new Button('Show All');
  $setWidth_0(this.root, '100%');
  this.root.table['cellSpacing'] = 20;
  $setHorizontalAlignment(this.root, ($clinit_HasHorizontalAlignment() , ALIGN_CENTER));
  $add_3(this.root, new HTML('<h2>Insurance & Pension Dashboard<\/h2>'));
  $setStyleName(this.addCustomerButton, 'add-btn');
  $add_3(this.root, this.addCustomerButton);
  searchPanel = new HorizontalPanel;
  searchPanel.table['cellSpacing'] = 10;
  $getElement(this.searchBox)['placeholder'] = 'Enter Customer ID';
  ($clinit_DOM() , searchPanel.element).className = 'search-panel';
  $add_2(searchPanel, this.searchBox);
  $add_2(searchPanel, this.searchButton);
  $add_2(searchPanel, this.showAllButton);
  $add_3(this.root, searchPanel);
  $createColumns(this);
  $setWidth_0(this.table, '95%');
  $setVisibleRange(this.table, new Range_0(0, 50));
  $add_3(this.root, this.table);
  $setStyleName(this.root, 'form-container');
  $initWidget(this, this.root);
  $addDomHandler(this.addCustomerButton, new Dashboard$lambda$0$Type, ($clinit_ClickEvent() , $clinit_ClickEvent() , TYPE_0));
  $addDomHandler(this.searchButton, new Dashboard$lambda$1$Type(this), (null , TYPE_0));
  $addDomHandler(this.showAllButton, new Dashboard$lambda$2$Type(this), (null , TYPE_0));
  $getAllCustomers(this.serviceAsync, new Dashboard$17(this));
}

function lambda$3(customerDTO_1){
  $clinit_RootPanel();
  $clear_0(get_0());
  $add_0(get_0(), new EditCustomerView(customerDTO_1.customerId));
}

defineClass(91, 433, $intern_21, Dashboard);
var Lcom_ipms_web_ui_Dashboard_2_classLit = createForClass('com.ipms.web.ui', 'Dashboard', 91);
function $onSuccess_1(this$static, result){
  if (!result) {
    $wnd.alert('Customer not found');
    return;
  }
  $setRowCount(this$static.this$01.table, 1);
  $setRowData(this$static.this$01.table, ($clinit_Collections() , new Collections$SingletonList(result)));
}

function Dashboard$1(this$0){
  this.this$01 = this$0;
}

defineClass(185, 1, {}, Dashboard$1);
_.onSuccess = function onSuccess_2(result){
  $onSuccess_1(this, castTo(result, 21));
}
;
_.onFailure = function onFailure_2(caught){
  $wnd.alert('Customer not found');
}
;
var Lcom_ipms_web_ui_Dashboard$1_2_classLit = createForClass('com.ipms.web.ui', 'Dashboard/1', 185);
function Dashboard$10($anonymous0){
  Column.call(this, $anonymous0);
}

defineClass(196, 18, $intern_23, Dashboard$10);
_.getValue = function getValue(object){
  return valueOf_6(castTo(object, 21).customerType);
}
;
var Lcom_ipms_web_ui_Dashboard$10_2_classLit = createForClass('com.ipms.web.ui', 'Dashboard/10', 196);
function Dashboard$11($anonymous0){
  Column.call(this, $anonymous0);
}

defineClass(197, 18, $intern_23, Dashboard$11);
_.getValue = function getValue_0(object){
  return valueOf_6(castTo(object, 21).age);
}
;
var Lcom_ipms_web_ui_Dashboard$11_2_classLit = createForClass('com.ipms.web.ui', 'Dashboard/11', 197);
function Dashboard$12($anonymous0){
  Column.call(this, $anonymous0);
}

defineClass(198, 18, $intern_23, Dashboard$12);
_.getValue = function getValue_1(object){
  return castTo(object, 21).name_0;
}
;
var Lcom_ipms_web_ui_Dashboard$12_2_classLit = createForClass('com.ipms.web.ui', 'Dashboard/12', 198);
function Dashboard$13($anonymous0){
  Column.call(this, $anonymous0);
}

defineClass(199, 18, $intern_23, Dashboard$13);
_.getValue = function getValue_2(object){
  return valueOf_6(castTo(object, 21).customerId);
}
;
var Lcom_ipms_web_ui_Dashboard$13_2_classLit = createForClass('com.ipms.web.ui', 'Dashboard/13', 199);
function Dashboard$14($anonymous0){
  Column.call(this, $anonymous0);
}

defineClass(200, 18, $intern_23, Dashboard$14);
_.getValue = function getValue_3(object){
  return castTo(object, 21) , 'Edit';
}
;
var Lcom_ipms_web_ui_Dashboard$14_2_classLit = createForClass('com.ipms.web.ui', 'Dashboard/14', 200);
function Dashboard$15($anonymous0){
  Column.call(this, $anonymous0);
}

defineClass(202, 18, $intern_23, Dashboard$15);
_.getValue = function getValue_4(object){
  return castTo(object, 21) , 'Delete';
}
;
var Lcom_ipms_web_ui_Dashboard$15_2_classLit = createForClass('com.ipms.web.ui', 'Dashboard/15', 202);
function $onSuccess_2(this$static){
  alert_0('Customer with id: ' + this$static.val$customer2.customerId + ' deleted successfully');
  $loadCustomers(this$static.this$01);
}

function Dashboard$16(this$0, val$customer){
  this.this$01 = this$0;
  this.val$customer2 = val$customer;
}

defineClass(203, 1, {}, Dashboard$16);
_.onSuccess = function onSuccess_3(result){
  var lastArg;
  $onSuccess_2((lastArg = this , throwClassCastExceptionUnlessNull(result) , lastArg));
}
;
_.onFailure = function onFailure_3(caught){
  alert_0(caught.getMessage());
}
;
var Lcom_ipms_web_ui_Dashboard$16_2_classLit = createForClass('com.ipms.web.ui', 'Dashboard/16', 203);
function $onSuccess_3(this$static, result){
  $setRowData(this$static.this$01.table, result);
}

function Dashboard$17(this$0){
  this.this$01 = this$0;
}

defineClass(94, 1, {}, Dashboard$17);
_.onSuccess = function onSuccess_4(result){
  $onSuccess_3(this, castTo(result, 32));
}
;
_.onFailure = function onFailure_4(caught){
  $wnd.alert('Unable to load customers');
}
;
var Lcom_ipms_web_ui_Dashboard$17_2_classLit = createForClass('com.ipms.web.ui', 'Dashboard/17', 94);
function Dashboard$2($anonymous0){
  Column.call(this, $anonymous0);
}

defineClass(188, 18, $intern_23, Dashboard$2);
_.getValue = function getValue_5(object){
  return castTo(object, 21).nomineeName;
}
;
var Lcom_ipms_web_ui_Dashboard$2_2_classLit = createForClass('com.ipms.web.ui', 'Dashboard/2', 188);
function Dashboard$3($anonymous0){
  Column.call(this, $anonymous0);
}

defineClass(189, 18, $intern_23, Dashboard$3);
_.getValue = function getValue_6(object){
  return valueOf_6(castTo(object, 21).retirementAge);
}
;
var Lcom_ipms_web_ui_Dashboard$3_2_classLit = createForClass('com.ipms.web.ui', 'Dashboard/3', 189);
function Dashboard$4($anonymous0){
  Column.call(this, $anonymous0);
}

defineClass(190, 18, $intern_23, Dashboard$4);
_.getValue = function getValue_7(object){
  return valueOf_6(castTo(object, 21).pensionForecast);
}
;
var Lcom_ipms_web_ui_Dashboard$4_2_classLit = createForClass('com.ipms.web.ui', 'Dashboard/4', 190);
function Dashboard$5($anonymous0){
  Column.call(this, $anonymous0);
}

defineClass(191, 18, $intern_23, Dashboard$5);
_.getValue = function getValue_8(object){
  return valueOf_6(castTo(object, 21).monthlyPensionContribution);
}
;
var Lcom_ipms_web_ui_Dashboard$5_2_classLit = createForClass('com.ipms.web.ui', 'Dashboard/5', 191);
function Dashboard$6($anonymous0){
  Column.call(this, $anonymous0);
}

defineClass(192, 18, $intern_23, Dashboard$6);
_.getValue = function getValue_9(object){
  return valueOf_6(castTo(object, 21).pensionPlanType);
}
;
var Lcom_ipms_web_ui_Dashboard$6_2_classLit = createForClass('com.ipms.web.ui', 'Dashboard/6', 192);
function Dashboard$7($anonymous0){
  Column.call(this, $anonymous0);
}

defineClass(193, 18, $intern_23, Dashboard$7);
_.getValue = function getValue_10(object){
  return valueOf_6(castTo(object, 21).monthlyInsurancePremium);
}
;
var Lcom_ipms_web_ui_Dashboard$7_2_classLit = createForClass('com.ipms.web.ui', 'Dashboard/7', 193);
function Dashboard$8($anonymous0){
  Column.call(this, $anonymous0);
}

defineClass(194, 18, $intern_23, Dashboard$8);
_.getValue = function getValue_11(object){
  return valueOf_6(castTo(object, 21).insuranceCoverageAmount);
}
;
var Lcom_ipms_web_ui_Dashboard$8_2_classLit = createForClass('com.ipms.web.ui', 'Dashboard/8', 194);
function Dashboard$9($anonymous0){
  Column.call(this, $anonymous0);
}

defineClass(195, 18, $intern_23, Dashboard$9);
_.getValue = function getValue_12(object){
  return valueOf_6(castTo(object, 21).insurancePolicyType);
}
;
var Lcom_ipms_web_ui_Dashboard$9_2_classLit = createForClass('com.ipms.web.ui', 'Dashboard/9', 195);
function Dashboard$lambda$0$Type(){
}

defineClass(184, 1, $intern_32, Dashboard$lambda$0$Type);
_.onClick = function onClick_3(arg0){
  $clinit_RootPanel();
  $clear_0(get_0());
  $add_0(get_0(), new CreateCustomerView);
}
;
var Lcom_ipms_web_ui_Dashboard$lambda$0$Type_2_classLit = createForClass('com.ipms.web.ui', 'Dashboard/lambda$0$Type', 184);
function Dashboard$lambda$1$Type($$outer_0){
  this.$$outer_0 = $$outer_0;
}

defineClass(186, 1, $intern_32, Dashboard$lambda$1$Type);
_.onClick = function onClick_4(arg0){
  $lambda$1(this.$$outer_0);
}
;
var Lcom_ipms_web_ui_Dashboard$lambda$1$Type_2_classLit = createForClass('com.ipms.web.ui', 'Dashboard/lambda$1$Type', 186);
function Dashboard$lambda$2$Type($$outer_0){
  this.$$outer_0 = $$outer_0;
}

defineClass(187, 1, $intern_32, Dashboard$lambda$2$Type);
_.onClick = function onClick_5(arg0){
  $lambda$2(this.$$outer_0);
}
;
var Lcom_ipms_web_ui_Dashboard$lambda$2$Type_2_classLit = createForClass('com.ipms.web.ui', 'Dashboard/lambda$2$Type', 187);
function Dashboard$lambda$3$Type(){
}

defineClass(201, 1, {}, Dashboard$lambda$3$Type);
_.update = function update_1(arg0, arg1, arg2){
  var lastArg;
  lambda$3((lastArg = castTo(arg1, 21) , lastArg));
}
;
var Lcom_ipms_web_ui_Dashboard$lambda$3$Type_2_classLit = createForClass('com.ipms.web.ui', 'Dashboard/lambda$3$Type', 201);
function Dashboard$lambda$4$Type($$outer_0){
  this.$$outer_0 = $$outer_0;
}

defineClass(204, 1, {}, Dashboard$lambda$4$Type);
_.update = function update_2(arg0, arg1, arg2){
  var lastArg;
  $lambda$4_0(this.$$outer_0, (lastArg = castTo(arg1, 21) , lastArg));
}
;
var Lcom_ipms_web_ui_Dashboard$lambda$4$Type_2_classLit = createForClass('com.ipms.web.ui', 'Dashboard/lambda$4$Type', 204);
function $updateCustomer_0(this$static){
  var customerDTO;
  if (!$validateCustomerDetails(this$static)) {
    return;
  }
  customerDTO = $createDTO(this$static);
  $setCustomerId(customerDTO, this$static.customerId);
  $updateCustomer(this$static.customerRpcServiceAsync, customerDTO, new EditCustomerView$2);
}

function EditCustomerView(customerId){
  var panel;
  AbstractCustomerView.call(this, 'Update Customer');
  this.updateButton = new Button('Update');
  this.customerId = customerId;
  $getCustomerById(this.customerRpcServiceAsync, this.customerId, new EditCustomerView$1(this));
  panel = new HorizontalPanel;
  panel.table['cellSpacing'] = 15;
  $setStyleName(this.updateButton, 'update-btn');
  $setStyleName(this.cancelButton, 'cancel-btn');
  $add_2(panel, this.updateButton);
  $add_2(panel, this.cancelButton);
  $add_3(this.root, panel);
  $addDomHandler(this.updateButton, new EditCustomerView$lambda$0$Type(this), ($clinit_ClickEvent() , $clinit_ClickEvent() , TYPE_0));
  $initWidget(this, this.root);
}

defineClass(389, 162, $intern_21, EditCustomerView);
var Lcom_ipms_web_ui_EditCustomerView_2_classLit = createForClass('com.ipms.web.ui', 'EditCustomerView', 389);
function $onSuccess_4(this$static, result){
  $populate(this$static.this$01, result);
}

function EditCustomerView$1(this$0){
  this.this$01 = this$0;
}

defineClass(391, 1, {}, EditCustomerView$1);
_.onSuccess = function onSuccess_5(result){
  $onSuccess_4(this, castTo(result, 21));
}
;
_.onFailure = function onFailure_5(caught){
  $wnd.alert('Unable to load customer');
}
;
var Lcom_ipms_web_ui_EditCustomerView$1_2_classLit = createForClass('com.ipms.web.ui', 'EditCustomerView/1', 391);
function EditCustomerView$2(){
}

defineClass(392, 1, {}, EditCustomerView$2);
_.onSuccess = function onSuccess_6(result){
  castTo(result, 21);
  $wnd.alert('Customer updated successfully');
  $clinit_RootPanel();
  $clear_0(get_0());
  $add_0(get_0(), new Dashboard);
}
;
_.onFailure = function onFailure_6(caught){
  alert_0(caught.getMessage());
}
;
var Lcom_ipms_web_ui_EditCustomerView$2_2_classLit = createForClass('com.ipms.web.ui', 'EditCustomerView/2', 392);
function EditCustomerView$lambda$0$Type($$outer_0){
  this.$$outer_0 = $$outer_0;
}

defineClass(390, 1, $intern_32, EditCustomerView$lambda$0$Type);
_.onClick = function onClick_6(arg0){
  $updateCustomer_0(this.$$outer_0);
}
;
var Lcom_ipms_web_ui_EditCustomerView$lambda$0$Type_2_classLit = createForClass('com.ipms.web.ui', 'EditCustomerView/lambda$0$Type', 390);
function $charAt(this$static, index_0){
  return $charAt_0(this$static.string, index_0);
}

function $replace0(this$static, start_0, end, toInsert){
  var length_0;
  length_0 = this$static.string.length;
  end > length_0?(end = length_0):checkCriticalStringElementIndex(start_0, end + 1);
  this$static.string = $substring_0(this$static.string, 0, start_0) + ('' + toInsert) + $substring(this$static.string, end);
}

function $setCharAt(this$static, index_0, x_0){
  $replace0(this$static, index_0, index_0 + 1, String.fromCharCode(x_0));
}

function AbstractStringBuilder(string){
  this.string = string;
}

defineClass(105, 1, {169:1});
_.toString_0 = function toString_14(){
  return this.string;
}
;
var Ljava_lang_AbstractStringBuilder_2_classLit = createForClass('java.lang', 'AbstractStringBuilder', 105);
function ArithmeticException(explanation){
  RuntimeException_0.call(this, explanation);
}

defineClass(68, 7, $intern_3, ArithmeticException);
var Ljava_lang_ArithmeticException_2_classLit = createForClass('java.lang', 'ArithmeticException', 68);
function IndexOutOfBoundsException(){
  RuntimeException.call(this);
}

function IndexOutOfBoundsException_0(message){
  RuntimeException_0.call(this, message);
}

defineClass(31, 7, $intern_3, IndexOutOfBoundsException, IndexOutOfBoundsException_0);
var Ljava_lang_IndexOutOfBoundsException_2_classLit = createForClass('java.lang', 'IndexOutOfBoundsException', 31);
function ArrayIndexOutOfBoundsException(){
  IndexOutOfBoundsException.call(this);
}

defineClass(352, 31, $intern_3, ArrayIndexOutOfBoundsException);
var Ljava_lang_ArrayIndexOutOfBoundsException_2_classLit = createForClass('java.lang', 'ArrayIndexOutOfBoundsException', 352);
function ArrayStoreException(){
  RuntimeException.call(this);
}

function ArrayStoreException_0(message){
  RuntimeException_0.call(this, message);
}

defineClass(129, 7, $intern_3, ArrayStoreException, ArrayStoreException_0);
var Ljava_lang_ArrayStoreException_2_classLit = createForClass('java.lang', 'ArrayStoreException', 129);
function $clinit_Boolean(){
  $clinit_Boolean = emptyMethod;
}

function $hashCode(this$static){
  return (checkCriticalNotNull(this$static) , this$static)?1231:1237;
}

booleanCastMap = {3:1, 5:1};
var Ljava_lang_Boolean_2_classLit = createForClass('java.lang', 'Boolean', 428);
function __parseAndValidateDouble(s){
  floatRegex == null && (floatRegex = new RegExp('^\\s*[+-]?(NaN|Infinity|((\\d+\\.?\\d*)|(\\.\\d+))([eE][+-]?\\d+)?[dDfF]?)\\s*$'));
  if (!floatRegex.test(s)) {
    throw toJs(new NumberFormatException('For input string: "' + s + '"'));
  }
  return parseFloat(s);
}

function __parseAndValidateInt(s){
  var i, isTooLow, length_0, startIndex, toReturn;
  if (s == null) {
    throw toJs(new NumberFormatException('null'));
  }
  length_0 = s.length;
  startIndex = length_0 > 0 && (checkCriticalStringElementIndex(0, s.length) , s.charCodeAt(0) == 45 || (checkCriticalStringElementIndex(0, s.length) , s.charCodeAt(0) == 43))?1:0;
  for (i = startIndex; i < length_0; i++) {
    if (digit_0((checkCriticalStringElementIndex(i, s.length) , s.charCodeAt(i))) == -1) {
      throw toJs(new NumberFormatException('For input string: "' + s + '"'));
    }
  }
  toReturn = parseInt(s, 10);
  isTooLow = toReturn < $intern_34;
  if (isNaN(toReturn)) {
    throw toJs(new NumberFormatException('For input string: "' + s + '"'));
  }
   else if (isTooLow || toReturn > $intern_0) {
    throw toJs(new NumberFormatException('For input string: "' + s + '"'));
  }
  return toReturn;
}

function __parseAndValidateLong(s){
  var c, firstTime, head, i, length_0, maxDigits, minValue, negative, orig, radixPower, toReturn;
  if (s == null) {
    throw toJs(new NumberFormatException('null'));
  }
  orig = s;
  length_0 = s.length;
  negative = false;
  if (length_0 > 0) {
    c = (checkCriticalStringElementIndex(0, s.length) , s.charCodeAt(0));
    if (c == 45 || c == 43) {
      s = (checkCriticalStringElementIndex(1, s.length + 1) , s.substr(1));
      --length_0;
      negative = c == 45;
    }
  }
  if (length_0 == 0) {
    throw toJs(new NumberFormatException('For input string: "' + orig + '"'));
  }
  while (s.length > 0 && (checkCriticalStringElementIndex(0, s.length) , s.charCodeAt(0) == 48)) {
    s = (checkCriticalStringElementIndex(1, s.length + 1) , s.substr(1));
    --length_0;
  }
  if (length_0 > ($clinit_Number$__ParseLong() , maxLengthForRadix)[10]) {
    throw toJs(new NumberFormatException('For input string: "' + orig + '"'));
  }
  for (i = 0; i < length_0; i++) {
    if (digit_0((checkCriticalStringElementIndex(i, s.length) , s.charCodeAt(i))) == -1) {
      throw toJs(new NumberFormatException('For input string: "' + orig + '"'));
    }
  }
  toReturn = 0;
  maxDigits = maxDigitsForRadix[10];
  radixPower = maxDigitsRadixPower[10];
  minValue = neg_0(maxValueForRadix[10]);
  firstTime = true;
  head = length_0 % maxDigits;
  if (head > 0) {
    toReturn = -parseInt((checkCriticalStringBounds(0, head, s.length) , s.substr(0, head)), 10);
    s = (checkCriticalStringElementIndex(head, s.length + 1) , s.substr(head));
    length_0 -= head;
    firstTime = false;
  }
  while (length_0 >= maxDigits) {
    head = parseInt((checkCriticalStringBounds(0, maxDigits, s.length) , s.substr(0, maxDigits)), 10);
    s = (checkCriticalStringElementIndex(maxDigits, s.length + 1) , s.substr(maxDigits));
    length_0 -= maxDigits;
    if (firstTime) {
      firstTime = false;
    }
     else {
      if (compare_0(toReturn, minValue) < 0) {
        throw toJs(new NumberFormatException('For input string: "' + orig + '"'));
      }
      toReturn = mul_0(toReturn, radixPower);
    }
    toReturn = sub_1(toReturn, head);
  }
  if (compare_0(toReturn, 0) > 0) {
    throw toJs(new NumberFormatException('For input string: "' + orig + '"'));
  }
  if (!negative) {
    toReturn = neg_0(toReturn);
    if (compare_0(toReturn, 0) < 0) {
      throw toJs(new NumberFormatException('For input string: "' + orig + '"'));
    }
  }
  return toReturn;
}

defineClass(53, 1, {3:1, 53:1});
var floatRegex;
var Ljava_lang_Number_2_classLit = createForClass('java.lang', 'Number', 53);
function Byte(value_0){
  this.value_0 = value_0;
}

defineClass(81, 53, {3:1, 81:1, 5:1, 53:1}, Byte);
_.doubleValue = function doubleValue(){
  return this.value_0;
}
;
_.equals_0 = function equals_7(o){
  return instanceOf(o, 81) && castTo(o, 81).value_0 == this.value_0;
}
;
_.hashCode_1 = function hashCode_9(){
  return this.value_0;
}
;
_.longValue = function longValue_0(){
  return this.value_0;
}
;
_.toString_0 = function toString_15(){
  return '' + this.value_0;
}
;
_.value_0 = 0;
var Ljava_lang_Byte_2_classLit = createForClass('java.lang', 'Byte', 81);
function $clinit_Byte$BoxedValues(){
  $clinit_Byte$BoxedValues = emptyMethod;
  boxedValues = initUnidimensionalArray(Ljava_lang_Byte_2_classLit, $intern_2, 81, 256, 0, 1);
}

function get_1(b){
  $clinit_Byte$BoxedValues();
  var rebase, result;
  rebase = b + 128;
  result = boxedValues[rebase];
  !result && (result = boxedValues[rebase] = new Byte(b));
  return result;
}

var boxedValues;
function Character(value_0){
  this.value_0 = value_0;
}

function digit_0(c){
  if (c >= 48 && c < 48 + $wnd.Math.min(10, 10)) {
    return c - 48;
  }
  if (c >= 97 && c < 97) {
    return c - 97 + 10;
  }
  if (c >= 65 && c < 65) {
    return c - 65 + 10;
  }
  return -1;
}

function valueOf_2(c){
  var result;
  if (c < 128) {
    return $clinit_Character$BoxedValues() , result = boxedValues_0[c] , !result && (result = boxedValues_0[c] = new Character(c)) , result;
  }
  return new Character(c);
}

defineClass(73, 1, {3:1, 73:1, 5:1}, Character);
_.equals_0 = function equals_8(o){
  return instanceOf(o, 73) && castTo(o, 73).value_0 == this.value_0;
}
;
_.hashCode_1 = function hashCode_10(){
  return this.value_0;
}
;
_.toString_0 = function toString_16(){
  return String.fromCharCode(this.value_0);
}
;
_.value_0 = 0;
var Ljava_lang_Character_2_classLit = createForClass('java.lang', 'Character', 73);
function $clinit_Character$BoxedValues(){
  $clinit_Character$BoxedValues = emptyMethod;
  boxedValues_0 = initUnidimensionalArray(Ljava_lang_Character_2_classLit, $intern_2, 73, 128, 0, 1);
}

var boxedValues_0;
function ClassCastException(){
  RuntimeException_0.call(this, null);
}

defineClass(171, 7, $intern_3, ClassCastException);
var Ljava_lang_ClassCastException_2_classLit = createForClass('java.lang', 'ClassCastException', 171);
function $doubleValue(this$static){
  return checkCriticalNotNull(this$static) , this$static;
}

function $equals_0(this$static, o){
  return checkCriticalNotNull(this$static) , maskUndefined(this$static) === maskUndefined(o);
}

function $hashCode_0(this$static){
  return round_int((checkCriticalNotNull(this$static) , this$static));
}

doubleCastMap = {3:1, 5:1, 170:1, 53:1};
var Ljava_lang_Double_2_classLit = createForClass('java.lang', 'Double', 170);
function Float(value_0){
  this.value_0 = value_0;
}

defineClass(92, 53, {3:1, 5:1, 92:1, 53:1}, Float);
_.doubleValue = function doubleValue_0(){
  return this.value_0;
}
;
_.equals_0 = function equals_9(o){
  return instanceOf(o, 92) && $equals_0(this.value_0, castTo(o, 92).value_0);
}
;
_.hashCode_1 = function hashCode_11(){
  return round_int(this.value_0);
}
;
_.longValue = function longValue_1(){
  return fromDouble_0(this.value_0);
}
;
_.toString_0 = function toString_18(){
  return '' + this.value_0;
}
;
_.value_0 = 0;
var Ljava_lang_Float_2_classLit = createForClass('java.lang', 'Float', 92);
function IllegalArgumentException(){
  RuntimeException.call(this);
}

function IllegalArgumentException_0(message){
  RuntimeException_0.call(this, message);
}

defineClass(23, 7, $intern_3, IllegalArgumentException, IllegalArgumentException_0);
var Ljava_lang_IllegalArgumentException_2_classLit = createForClass('java.lang', 'IllegalArgumentException', 23);
function IllegalStateException(){
  RuntimeException.call(this);
}

function IllegalStateException_0(s){
  RuntimeException_0.call(this, s);
}

defineClass(25, 7, $intern_3, IllegalStateException, IllegalStateException_0);
var Ljava_lang_IllegalStateException_2_classLit = createForClass('java.lang', 'IllegalStateException', 25);
function Integer(value_0){
  this.value_0 = value_0;
}

function numberOfLeadingZeros_0(i){
  var m, n, y_0;
  if (i < 0) {
    return 0;
  }
   else if (i == 0) {
    return 32;
  }
   else {
    y_0 = -(i >> 16);
    m = y_0 >> 16 & 16;
    n = 16 - m;
    i = i >> m;
    y_0 = i - 256;
    m = y_0 >> 16 & 8;
    n += m;
    i <<= m;
    y_0 = i - 4096;
    m = y_0 >> 16 & 4;
    n += m;
    i <<= m;
    y_0 = i - 16384;
    m = y_0 >> 16 & 2;
    n += m;
    i <<= m;
    y_0 = i >> 14;
    m = y_0 & ~(y_0 >> 1);
    return n + 2 - m;
  }
}

function numberOfTrailingZeros(i){
  var r, rtn;
  if (i == 0) {
    return 32;
  }
   else {
    rtn = 0;
    for (r = 1; (r & i) == 0; r <<= 1) {
      ++rtn;
    }
    return rtn;
  }
}

function valueOf_3(i){
  var rebase, result;
  if (i > -129 && i < 128) {
    return $clinit_Integer$BoxedValues() , rebase = i + 128 , result = boxedValues_1[rebase] , !result && (result = boxedValues_1[rebase] = new Integer(i)) , result;
  }
  return new Integer(i);
}

defineClass(30, 53, {3:1, 5:1, 30:1, 53:1}, Integer);
_.doubleValue = function doubleValue_1(){
  return this.value_0;
}
;
_.equals_0 = function equals_10(o){
  return instanceOf(o, 30) && castTo(o, 30).value_0 == this.value_0;
}
;
_.hashCode_1 = function hashCode_12(){
  return this.value_0;
}
;
_.longValue = function longValue_2(){
  return this.value_0;
}
;
_.toString_0 = function toString_19(){
  return '' + this.value_0;
}
;
_.value_0 = 0;
var Ljava_lang_Integer_2_classLit = createForClass('java.lang', 'Integer', 30);
function $clinit_Integer$BoxedValues(){
  $clinit_Integer$BoxedValues = emptyMethod;
  boxedValues_1 = initUnidimensionalArray(Ljava_lang_Integer_2_classLit, $intern_2, 30, 256, 0, 1);
}

var boxedValues_1;
function Long(value_0){
  this.value_0 = value_0;
}

function hashCode_14(l){
  return toInt_0(shru_0(l, 32)) ^ toInt_0(l);
}

function valueOf_4(l){
  var rebase, result;
  if (compare_0(l, -129) > 0 && compare_0(l, 128) < 0) {
    return $clinit_Long$BoxedValues() , rebase = toInt_0(l) + 128 , result = boxedValues_2[rebase] , !result && (result = boxedValues_2[rebase] = new Long(l)) , result;
  }
  return new Long(l);
}

defineClass(61, 53, {3:1, 5:1, 61:1, 53:1}, Long);
_.doubleValue = function doubleValue_2(){
  return toDouble_0(this.value_0);
}
;
_.equals_0 = function equals_11(o){
  return instanceOf(o, 61) && eq(castTo(o, 61).value_0, this.value_0);
}
;
_.hashCode_1 = function hashCode_13(){
  return hashCode_14(this.value_0);
}
;
_.longValue = function longValue_3(){
  return this.value_0;
}
;
_.toString_0 = function toString_20(){
  return '' + toString_7(this.value_0);
}
;
_.value_0 = 0;
var Ljava_lang_Long_2_classLit = createForClass('java.lang', 'Long', 61);
function $clinit_Long$BoxedValues(){
  $clinit_Long$BoxedValues = emptyMethod;
  boxedValues_2 = initUnidimensionalArray(Ljava_lang_Long_2_classLit, $intern_2, 61, 256, 0, 1);
}

var boxedValues_2;
function rint(x_0){
  var mod2;
  if ($wnd.Math.abs(x_0) < 4503599627370496) {
    mod2 = x_0 % 2;
    mod2 == -1.5 || mod2 == 0.5?(x_0 = $wnd.Math.floor(x_0)):(x_0 = toDouble_0(fromDouble_0($wnd.Math.round(x_0))));
  }
  return x_0;
}

defineClass(485, 1, {});
function NullPointerException(){
  RuntimeException.call(this);
}

function NullPointerException_0(message){
  RuntimeException_0.call(this, message);
}

defineClass(48, 106, $intern_3, NullPointerException, NullPointerException_0);
_.createError = function createError_0(msg){
  return new TypeError(msg);
}
;
var Ljava_lang_NullPointerException_2_classLit = createForClass('java.lang', 'NullPointerException', 48);
function $clinit_Number$__ParseLong(){
  $clinit_Number$__ParseLong = emptyMethod;
  var i;
  maxDigitsForRadix = stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_2, 20, 15, [-1, -1, 30, 19, 15, 13, 11, 11, 10, 9, 9, 8, 8, 8, 8, 7, 7, 7, 7, 7, 7, 7, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 5]);
  maxDigitsRadixPower = initUnidimensionalArray(I_classLit, $intern_2, 20, 37, 15, 1);
  maxLengthForRadix = stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_2, 20, 15, [-1, -1, 63, 40, 32, 28, 25, 23, 21, 20, 19, 19, 18, 18, 17, 17, 16, 16, 16, 15, 15, 15, 15, 14, 14, 14, 14, 14, 14, 13, 13, 13, 13, 13, 13, 13, 13]);
  maxValueForRadix = initUnidimensionalArray(J_classLit, $intern_2, 20, 37, 14, 1);
  for (i = 2; i <= 36; i++) {
    maxDigitsRadixPower[i] = round_int($wnd.Math.pow(i, maxDigitsForRadix[i]));
    maxValueForRadix[i] = div_0({l:$intern_12, m:$intern_12, h:524287}, maxDigitsRadixPower[i]);
  }
}

var maxDigitsForRadix, maxDigitsRadixPower, maxLengthForRadix, maxValueForRadix;
function NumberFormatException(message){
  IllegalArgumentException_0.call(this, message);
}

defineClass(24, 23, {3:1, 24:1, 7:1, 6:1}, NumberFormatException);
var Ljava_lang_NumberFormatException_2_classLit = createForClass('java.lang', 'NumberFormatException', 24);
function Short(value_0){
  this.value_0 = value_0;
}

function valueOf_5(s){
  var rebase, result;
  if (s > -129 && s < 128) {
    return $clinit_Short$BoxedValues() , rebase = s + 128 , result = boxedValues_3[rebase] , !result && (result = boxedValues_3[rebase] = new Short(s)) , result;
  }
  return new Short(s);
}

defineClass(74, 53, {3:1, 5:1, 53:1, 74:1}, Short);
_.doubleValue = function doubleValue_3(){
  return this.value_0;
}
;
_.equals_0 = function equals_12(o){
  return instanceOf(o, 74) && castTo(o, 74).value_0 == this.value_0;
}
;
_.hashCode_1 = function hashCode_15(){
  return this.value_0;
}
;
_.longValue = function longValue_4(){
  return this.value_0;
}
;
_.toString_0 = function toString_21(){
  return '' + this.value_0;
}
;
_.value_0 = 0;
var Ljava_lang_Short_2_classLit = createForClass('java.lang', 'Short', 74);
function $clinit_Short$BoxedValues(){
  $clinit_Short$BoxedValues = emptyMethod;
  boxedValues_3 = initUnidimensionalArray(Ljava_lang_Short_2_classLit, $intern_2, 74, 256, 0, 1);
}

var boxedValues_3;
function $charAt_0(this$static, index_0){
  checkCriticalStringElementIndex(index_0, this$static.length);
  return this$static.charCodeAt(index_0);
}

function $endsWith(this$static, suffix){
  var suffixlength;
  suffixlength = suffix.length;
  return $equals_1(this$static.substr(this$static.length - suffixlength, suffixlength), suffix);
}

function $equals_1(this$static, other){
  return checkCriticalNotNull(this$static) , maskUndefined(this$static) === maskUndefined(other);
}

function $equalsIgnoreCase(this$static, other){
  checkCriticalNotNull(this$static);
  if (other == null) {
    return false;
  }
  if ($equals_1(this$static, other)) {
    return true;
  }
  return this$static.length == other.length && $equals_1(this$static.toLowerCase(), other.toLowerCase());
}

function $hashCode_1(this$static){
  var h, i;
  h = 0;
  for (i = 0; i < this$static.length; i++) {
    h = (h << 5) - h + (checkCriticalStringElementIndex(i, this$static.length) , this$static.charCodeAt(i)) | 0;
  }
  return h;
}

function $indexOf_0(this$static, str){
  return this$static.indexOf(str);
}

function $indexOf_1(this$static, str, startIndex){
  return this$static.indexOf(str, startIndex);
}

function $startsWith(this$static, prefix, toffset){
  return toffset >= 0 && $equals_1(this$static.substr(toffset, prefix.length), prefix);
}

function $substring(this$static, beginIndex){
  checkCriticalStringElementIndex(beginIndex, this$static.length + 1);
  return this$static.substr(beginIndex);
}

function $substring_0(this$static, beginIndex, endIndex){
  checkCriticalStringBounds(beginIndex, endIndex, this$static.length);
  return this$static.substr(beginIndex, endIndex - beginIndex);
}

function $toLowerCase(this$static, locale){
  return locale == ($clinit_Locale() , $clinit_Locale() , defaultLocale)?this$static.toLocaleLowerCase():this$static.toLowerCase();
}

function $trim(this$static){
  var end, length_0, start_0;
  length_0 = this$static.length;
  start_0 = 0;
  while (start_0 < length_0 && (checkCriticalStringElementIndex(start_0, this$static.length) , this$static.charCodeAt(start_0) <= 32)) {
    ++start_0;
  }
  end = length_0;
  while (end > start_0 && (checkCriticalStringElementIndex(end - 1, this$static.length) , this$static.charCodeAt(end - 1) <= 32)) {
    --end;
  }
  return start_0 > 0 || end < length_0?(checkCriticalStringBounds(start_0, end, this$static.length) , this$static.substr(start_0, end - start_0)):this$static;
}

function fromCharCode(array){
  return String.fromCharCode.apply(null, array);
}

function valueOf_6(x_0){
  return x_0 == null?'null':toString_8(x_0);
}

function valueOf_7(x_0, offset, count){
  var batchEnd, batchStart, end, s;
  end = offset + count;
  checkCriticalStringBounds(offset, end, x_0.length);
  s = '';
  for (batchStart = offset; batchStart < end;) {
    batchEnd = $wnd.Math.min(batchStart + 10000, end);
    s += fromCharCode(x_0.slice(batchStart, batchEnd));
    batchStart = batchEnd;
  }
  return s;
}

stringCastMap = {3:1, 169:1, 5:1, 2:1};
var Ljava_lang_String_2_classLit = createForClass('java.lang', 'String', 2);
function $append_1(this$static, x_0){
  this$static.string += String.fromCharCode(x_0);
  return this$static;
}

function $append_2(this$static, x_0){
  this$static.string += x_0;
  return this$static;
}

function $append_3(this$static, x_0){
  this$static.string += '' + x_0;
  return this$static;
}

function $append_4(this$static, x_0){
  this$static.string += '' + x_0;
  return this$static;
}

function $delete(this$static, start_0, end){
  $replace0(this$static, start_0, end, '');
  return this$static;
}

function $insert_0(this$static, index_0, x_0){
  $replace0(this$static, index_0, index_0, x_0);
  return this$static;
}

function StringBuilder(){
  AbstractStringBuilder.call(this, '');
}

function StringBuilder_0(){
  AbstractStringBuilder.call(this, '');
}

function StringBuilder_1(s){
  AbstractStringBuilder.call(this, (checkCriticalNotNull(s) , s));
}

defineClass(19, 105, {169:1}, StringBuilder, StringBuilder_0, StringBuilder_1);
var Ljava_lang_StringBuilder_2_classLit = createForClass('java.lang', 'StringBuilder', 19);
function StringIndexOutOfBoundsException(message){
  IndexOutOfBoundsException_0.call(this, message);
}

defineClass(127, 31, $intern_3, StringIndexOutOfBoundsException);
var Ljava_lang_StringIndexOutOfBoundsException_2_classLit = createForClass('java.lang', 'StringIndexOutOfBoundsException', 127);
function arraycopy(src_0, srcOfs, dest, destOfs, len){
  var destArray, destComp, destEnd, destType, srcArray, srcComp, srcType;
  checkCriticalNotNull_0(src_0, 'src');
  checkCriticalNotNull_0(dest, 'dest');
  srcType = getClass__Ljava_lang_Class___devirtual$(src_0);
  destType = getClass__Ljava_lang_Class___devirtual$(dest);
  checkCriticalArrayType_0((srcType.modifiers & 4) != 0, 'srcType is not an array');
  checkCriticalArrayType_0((destType.modifiers & 4) != 0, 'destType is not an array');
  srcComp = srcType.componentType;
  destComp = destType.componentType;
  checkCriticalArrayType_0((srcComp.modifiers & 1) != 0?srcComp == destComp:(destComp.modifiers & 1) == 0, "Array types don't match");
  checkArrayCopyIndicies(src_0, srcOfs, dest, destOfs, len);
  if ((srcComp.modifiers & 1) == 0 && srcType != destType) {
    srcArray = castToArray(src_0);
    destArray = castToArray(dest);
    if (src_0 === dest && srcOfs < destOfs) {
      srcOfs += len;
      for (destEnd = destOfs + len; destEnd-- > destOfs;) {
        setCheck(destArray, destEnd, srcArray[--srcOfs]);
      }
    }
     else {
      for (destEnd = destOfs + len; destOfs < destEnd;) {
        setCheck(destArray, destOfs++, srcArray[srcOfs++]);
      }
    }
  }
   else {
    copy(src_0, srcOfs, dest, destOfs, len);
  }
}

function checkArrayCopyIndicies(src_0, srcOfs, dest, destOfs, len){
  var destlen, srclen;
  srclen = src_0.length;
  destlen = dest.length;
  if (srcOfs < 0 || destOfs < 0 || len < 0 || srcOfs + len > srclen || destOfs + len > destlen) {
    throw toJs(new IndexOutOfBoundsException);
  }
}

defineClass(490, 1, {});
function UnsupportedOperationException(){
  RuntimeException.call(this);
}

function UnsupportedOperationException_0(message){
  RuntimeException_0.call(this, message);
}

defineClass(27, 7, {3:1, 7:1, 6:1, 27:1}, UnsupportedOperationException, UnsupportedOperationException_0);
var Ljava_lang_UnsupportedOperationException_2_classLit = createForClass('java.lang', 'UnsupportedOperationException', 27);
function $clinit_BigDecimal(){
  $clinit_BigDecimal = emptyMethod;
  var i, j, j0;
  new BigDecimal_0(1, 0);
  new BigDecimal_0(10, 0);
  new BigDecimal_0(0, 0);
  BI_SCALED_BY_ZERO = initUnidimensionalArray(Ljava_math_BigDecimal_2_classLit, $intern_2, 26, 11, 0, 1);
  CH_ZEROS = initUnidimensionalArray(C_classLit, $intern_2, 20, 100, 15, 1);
  DOUBLE_FIVE_POW = stampJavaTypeInfo(getClassLiteralForArray(D_classLit, 1), $intern_2, 20, 15, [1, 5, 25, 125, 625, 3125, 15625, 78125, 390625, 1953125, 9765625, 48828125, 244140625, 1220703125, 6103515625, 30517578125, 152587890625, 762939453125, 3814697265625, 19073486328125, 95367431640625, 476837158203125, 2384185791015625]);
  DOUBLE_FIVE_POW_BIT_LENGTH = initUnidimensionalArray(I_classLit, $intern_2, 20, DOUBLE_FIVE_POW.length, 15, 1);
  DOUBLE_TEN_POW = stampJavaTypeInfo(getClassLiteralForArray(D_classLit, 1), $intern_2, 20, 15, [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000, $intern_17, 10000000000, 100000000000, 1000000000000, 10000000000000, 100000000000000, 1000000000000000, 10000000000000000]);
  DOUBLE_TEN_POW_BIT_LENGTH = initUnidimensionalArray(I_classLit, $intern_2, 20, DOUBLE_TEN_POW.length, 15, 1);
  ZERO_SCALED_BY = initUnidimensionalArray(Ljava_math_BigDecimal_2_classLit, $intern_2, 26, 11, 0, 1);
  i = 0;
  for (; i < ZERO_SCALED_BY.length; i++) {
    BI_SCALED_BY_ZERO[i] = new BigDecimal_0(i, 0);
    ZERO_SCALED_BY[i] = new BigDecimal_0(0, i);
    CH_ZEROS[i] = 48;
  }
  for (; i < CH_ZEROS.length; i++) {
    CH_ZEROS[i] = 48;
  }
  for (j0 = 0; j0 < DOUBLE_FIVE_POW_BIT_LENGTH.length; j0++) {
    DOUBLE_FIVE_POW_BIT_LENGTH[j0] = bitLength(DOUBLE_FIVE_POW[j0]);
  }
  for (j = 0; j < DOUBLE_TEN_POW_BIT_LENGTH.length; j++) {
    DOUBLE_TEN_POW_BIT_LENGTH[j] = bitLength(DOUBLE_TEN_POW[j]);
  }
  $clinit_Multiplication();
}

function $compareTo(this$static, val){
  var diffPrecision, diffScale, thisSign, thisUnscaled, valUnscaled, valueSign;
  thisSign = $signum(this$static);
  valueSign = $signum(val);
  if (thisSign == valueSign) {
    if (this$static.scale == val.scale && this$static.bitLength < 54 && val.bitLength < 54) {
      return this$static.smallValue < val.smallValue?-1:this$static.smallValue > val.smallValue?1:0;
    }
    diffScale = this$static.scale - val.scale;
    diffPrecision = (this$static.precision > 0?this$static.precision:$wnd.Math.floor((this$static.bitLength - 1) * $intern_35) + 1) - (val.precision > 0?val.precision:$wnd.Math.floor((val.bitLength - 1) * $intern_35) + 1);
    if (diffPrecision > diffScale + 1) {
      return thisSign;
    }
     else if (diffPrecision < diffScale - 1) {
      return -thisSign;
    }
     else {
      thisUnscaled = (!this$static.intVal && (this$static.intVal = valueOf_10(fromDouble_0(this$static.smallValue))) , this$static.intVal);
      valUnscaled = (!val.intVal && (val.intVal = valueOf_10(fromDouble_0(val.smallValue))) , val.intVal);
      diffScale < 0?(thisUnscaled = $multiply_0(thisUnscaled, powerOf10(-diffScale))):diffScale > 0 && (valUnscaled = $multiply_0(valUnscaled, powerOf10(diffScale)));
      return $compareTo_0(thisUnscaled, valUnscaled);
    }
  }
   else 
    return thisSign < valueSign?-1:1;
}

function $multiply(this$static, multiplicand){
  var newScale;
  newScale = this$static.scale + multiplicand.scale;
  if (this$static.bitLength == 0 && this$static.smallValue != -1 || multiplicand.bitLength == 0 && multiplicand.smallValue != -1) {
    return zeroScaledBy(newScale);
  }
  if (this$static.bitLength + multiplicand.bitLength < 54) {
    return new BigDecimal(this$static.smallValue * multiplicand.smallValue, toIntScale(newScale));
  }
  return new BigDecimal_2($multiply_0((!this$static.intVal && (this$static.intVal = valueOf_10(fromDouble_0(this$static.smallValue))) , this$static.intVal), (!multiplicand.intVal && (multiplicand.intVal = valueOf_10(fromDouble_0(multiplicand.smallValue))) , multiplicand.intVal)), toIntScale(newScale));
}

function $negate(this$static){
  if (this$static.bitLength < 54) {
    return new BigDecimal(-this$static.smallValue, this$static.scale);
  }
  return new BigDecimal_1($negate_0((!this$static.intVal && (this$static.intVal = valueOf_10(fromDouble_0(this$static.smallValue))) , this$static.intVal)), this$static.scale);
}

function $setUnscaledValue(this$static, unscaledValue){
  var value_0;
  this$static.intVal = unscaledValue;
  this$static.bitLength = bitLength_1(unscaledValue);
  this$static.bitLength < 54 && (this$static.smallValue = (value_0 = unscaledValue.numberLength > 1?fromBits_0(unscaledValue.digits[0], unscaledValue.digits[1]):fromBits_0(unscaledValue.digits[0], 0) , toDouble_0(unscaledValue.sign > 0?value_0:neg_0(value_0))));
}

function $signum(this$static){
  if (this$static.bitLength < 54) {
    return this$static.smallValue < 0?-1:this$static.smallValue > 0?1:0;
  }
  return (!this$static.intVal && (this$static.intVal = valueOf_10(fromDouble_0(this$static.smallValue))) , this$static.intVal).sign;
}

function $toString_1(this$static){
  var begin, end, exponent, intString, result;
  if (this$static.toStringImage != null) {
    return this$static.toStringImage;
  }
  if (this$static.bitLength < 32) {
    this$static.toStringImage = toDecimalScaledString(fromDouble_0(this$static.smallValue), round_int(this$static.scale));
    return this$static.toStringImage;
  }
  intString = toDecimalScaledString_0((!this$static.intVal && (this$static.intVal = valueOf_10(fromDouble_0(this$static.smallValue))) , this$static.intVal), 0);
  if (this$static.scale == 0) {
    return intString;
  }
  begin = (!this$static.intVal && (this$static.intVal = valueOf_10(fromDouble_0(this$static.smallValue))) , this$static.intVal).sign < 0?2:1;
  end = intString.length;
  exponent = -this$static.scale + end - begin;
  result = new StringBuilder;
  result.string += '' + intString;
  if (this$static.scale > 0 && exponent >= -6) {
    if (exponent >= 0) {
      $insert_0(result, end - round_int(this$static.scale), String.fromCharCode(46));
    }
     else {
      $replace0(result, begin - 1, begin - 1, '0.');
      $insert_0(result, begin + 1, valueOf_7(CH_ZEROS, 0, -round_int(exponent) - 1));
    }
  }
   else {
    if (end - begin >= 1) {
      $insert_0(result, begin, String.fromCharCode(46));
      ++end;
    }
    $insert_0(result, end, String.fromCharCode(69));
    exponent > 0 && $insert_0(result, ++end, String.fromCharCode(43));
    $insert_0(result, ++end, '' + toString_7(fromDouble_0(exponent)));
  }
  this$static.toStringImage = result.string;
  return this$static.toStringImage;
}

function BigDecimal(smallValue, scale){
  this.smallValue = smallValue;
  this.scale = scale;
  this.bitLength = bitLength(smallValue);
}

function BigDecimal_0(smallValue, scale){
  this.scale = scale;
  this.bitLength = bitLength_0(smallValue);
  this.bitLength < 54?(this.smallValue = toDouble_0(smallValue)):(this.intVal = ($clinit_BigInteger() , compare_0(smallValue, 0) >= 0?fromBits(smallValue):$negate_0(fromBits(neg_0(smallValue)))));
}

function BigDecimal_1(unscaledVal, scale){
  this.scale = scale;
  $setUnscaledValue(this, (checkCriticalNotNull(unscaledVal) , unscaledVal));
}

function BigDecimal_2(unscaledVal, scale){
  BigDecimal_1.call(this, unscaledVal, scale);
}

function bitLength(value_0){
  var negative, result;
  if (value_0 > -140737488355328 && value_0 < 140737488355328) {
    if (value_0 == 0) {
      return 0;
    }
    negative = value_0 < 0;
    negative && (value_0 = -value_0);
    result = round_int($wnd.Math.floor($wnd.Math.log(value_0) / 0.6931471805599453));
    (!negative || value_0 != $wnd.Math.pow(2, result)) && ++result;
    return result;
  }
  return bitLength_0(fromDouble_0(value_0));
}

function bitLength_0(value_0){
  var high;
  compare_0(value_0, 0) < 0 && (value_0 = createLongEmul(not(isSmallLong0(value_0)?toBigLong(value_0):value_0)));
  return high = toInt_0(shru_0(value_0, 32)) , 64 - (high != 0?numberOfLeadingZeros_0(high):numberOfLeadingZeros_0(toInt_0(value_0)) + 32);
}

function toIntScale(doubleScale){
  if (doubleScale < $intern_34) {
    throw toJs(new ArithmeticException('Overflow'));
  }
   else if (doubleScale > $intern_0) {
    throw toJs(new ArithmeticException('Underflow'));
  }
   else {
    return round_int(doubleScale);
  }
}

function valueOf_8(unscaledVal){
  $clinit_BigDecimal();
  if (compare_0(unscaledVal, 0) >= 0 && compare_0(unscaledVal, 11) < 0) {
    return BI_SCALED_BY_ZERO[toInt_0(unscaledVal)];
  }
  return new BigDecimal_0(unscaledVal, 0);
}

function valueOf_9(scale){
  if (scale == 0) {
    return valueOf_8(0);
  }
  if (scale >= 0 && scale < ZERO_SCALED_BY.length) {
    return ZERO_SCALED_BY[scale];
  }
  return new BigDecimal_0(0, scale);
}

function zeroScaledBy(doubleScale){
  if (doubleScale == round_int(doubleScale)) {
    return valueOf_9(round_int(doubleScale));
  }
  if (doubleScale >= 0) {
    return new BigDecimal_0(0, $intern_0);
  }
  return new BigDecimal_0(0, $intern_34);
}

defineClass(26, 53, {3:1, 5:1, 53:1, 26:1}, BigDecimal, BigDecimal_0, BigDecimal_1, BigDecimal_2);
_.doubleValue = function doubleValue_4(){
  return __parseAndValidateDouble($toString_1(this));
}
;
_.equals_0 = function equals_13(x_0){
  var x1;
  if (this === x_0) {
    return true;
  }
  if (instanceOf(x_0, 26)) {
    x1 = castTo(x_0, 26);
    return this.scale == x1.scale && $compareTo(this, x1) == 0;
  }
  return false;
}
;
_.hashCode_1 = function hashCode_16(){
  var longValue;
  if (this.hashCode_0 != 0) {
    return this.hashCode_0;
  }
  if (this.bitLength < 54) {
    longValue = fromDouble_0(this.smallValue);
    this.hashCode_0 = toInt_0(and_0(longValue, -1));
    this.hashCode_0 = 33 * this.hashCode_0 + toInt_0(and_0(shr_0(longValue, 32), -1));
    this.hashCode_0 = 17 * this.hashCode_0 + round_int(this.scale);
    return this.hashCode_0;
  }
  this.hashCode_0 = 17 * $hashCode_2(this.intVal) + round_int(this.scale);
  return this.hashCode_0;
}
;
_.longValue = function longValue_5(){
  return this.scale <= -64 || this.scale > (this.precision > 0?this.precision:$wnd.Math.floor((this.bitLength - 1) * $intern_35) + 1)?0:$longValue(this.scale == 0 || this.bitLength == 0 && this.smallValue != -1?(!this.intVal && (this.intVal = valueOf_10(fromDouble_0(this.smallValue))) , this.intVal):this.scale < 0?$multiply_0((!this.intVal && (this.intVal = valueOf_10(fromDouble_0(this.smallValue))) , this.intVal), powerOf10(-this.scale)):$divide((!this.intVal && (this.intVal = valueOf_10(fromDouble_0(this.smallValue))) , this.intVal), powerOf10(this.scale)));
}
;
_.toString_0 = function toString_22(){
  return $toString_1(this);
}
;
_.bitLength = 0;
_.hashCode_0 = 0;
_.precision = 0;
_.scale = 0;
_.smallValue = 0;
var BI_SCALED_BY_ZERO, CH_ZEROS, DOUBLE_FIVE_POW, DOUBLE_FIVE_POW_BIT_LENGTH, DOUBLE_TEN_POW, DOUBLE_TEN_POW_BIT_LENGTH, ZERO_SCALED_BY;
var Ljava_math_BigDecimal_2_classLit = createForClass('java.math', 'BigDecimal', 26);
function $clinit_BigInteger(){
  $clinit_BigInteger = emptyMethod;
  var i;
  ONE_0 = new BigInteger(1, 1);
  TEN = new BigInteger(1, 10);
  ZERO_0 = new BigInteger(0, 0);
  MINUS_ONE = new BigInteger(-1, 1);
  SMALL_VALUES = stampJavaTypeInfo(getClassLiteralForArray(Ljava_math_BigInteger_2_classLit, 1), $intern_2, 10, 0, [ZERO_0, ONE_0, new BigInteger(1, 2), new BigInteger(1, 3), new BigInteger(1, 4), new BigInteger(1, 5), new BigInteger(1, 6), new BigInteger(1, 7), new BigInteger(1, 8), new BigInteger(1, 9), TEN]);
  TWO_POWS = initUnidimensionalArray(Ljava_math_BigInteger_2_classLit, $intern_2, 10, 32, 0, 1);
  for (i = 0; i < TWO_POWS.length; i++) {
    TWO_POWS[i] = gte_0(shl_0(1, i), 0)?fromBits(shl_0(1, i)):$negate_0(fromBits(neg_0(shl_0(1, i))));
  }
}

function $compareTo_0(this$static, val){
  if (this$static.sign > val.sign) {
    return 1;
  }
  if (this$static.sign < val.sign) {
    return -1;
  }
  if (this$static.numberLength > val.numberLength) {
    return this$static.sign;
  }
  if (this$static.numberLength < val.numberLength) {
    return -val.sign;
  }
  return this$static.sign * compareArrays(this$static.digits, val.digits, this$static.numberLength);
}

function $cutOffLeadingZeroes(this$static){
  while (this$static.numberLength > 0 && this$static.digits[--this$static.numberLength] == 0)
  ;
  this$static.digits[this$static.numberLength++] == 0 && (this$static.sign = 0);
}

function $divide(this$static, divisor){
  var cmp, divisorLen, divisorSign, resDigits, resLength, resSign, result, thisLen, thisSign, val;
  if (divisor.sign == 0) {
    throw toJs(new ArithmeticException('BigInteger divide by zero'));
  }
  divisorSign = divisor.sign;
  if (divisor.numberLength == 1 && divisor.digits[0] == 1) {
    return divisor.sign > 0?this$static:this$static.sign == 0?this$static:new BigInteger_1(-this$static.sign, this$static.numberLength, this$static.digits);
  }
  thisSign = this$static.sign;
  thisLen = this$static.numberLength;
  divisorLen = divisor.numberLength;
  if (thisLen + divisorLen == 2) {
    val = div_0(and_0(this$static.digits[0], $intern_36), and_0(divisor.digits[0], $intern_36));
    thisSign != divisorSign && (val = neg_0(val));
    return compare_0(val, 0) >= 0?fromBits(val):$negate_0(fromBits(neg_0(val)));
  }
  cmp = thisLen != divisorLen?thisLen > divisorLen?1:-1:compareArrays(this$static.digits, divisor.digits, thisLen);
  if (cmp == 0) {
    return thisSign == divisorSign?ONE_0:MINUS_ONE;
  }
  if (cmp == -1) {
    return ZERO_0;
  }
  resLength = thisLen - divisorLen + 1;
  resDigits = initUnidimensionalArray(I_classLit, $intern_2, 20, resLength, 15, 1);
  resSign = thisSign == divisorSign?1:-1;
  divisorLen == 1?divideArrayByInt(resDigits, this$static.digits, thisLen, divisor.digits[0]):divide(resDigits, resLength, this$static.digits, thisLen, divisor.digits, divisorLen);
  result = new BigInteger_1(resSign, resLength, resDigits);
  $cutOffLeadingZeroes(result);
  return result;
}

function $equals_2(this$static, x_0){
  var x1;
  if (maskUndefined(this$static) === maskUndefined(x_0)) {
    return true;
  }
  if (instanceOf(x_0, 10)) {
    x1 = castTo(x_0, 10);
    return this$static.sign == x1.sign && this$static.numberLength == x1.numberLength && $equalsArrays(this$static, x1.digits);
  }
  return false;
}

function $equalsArrays(this$static, b){
  var i;
  for (i = this$static.numberLength - 1; i >= 0 && this$static.digits[i] === b[i]; i--)
  ;
  return i < 0;
}

function $getFirstNonzeroDigit(this$static){
  var i;
  if (this$static.firstNonzeroDigit == -2) {
    if (this$static.sign == 0) {
      i = -1;
    }
     else {
      for (i = 0; this$static.digits[i] == 0; i++)
      ;
    }
    this$static.firstNonzeroDigit = i;
  }
  return this$static.firstNonzeroDigit;
}

function $hashCode_2(this$static){
  var i;
  if (this$static.hashCode_0 != 0) {
    return this$static.hashCode_0;
  }
  for (i = 0; i < this$static.digits.length; i++) {
    this$static.hashCode_0 = this$static.hashCode_0 * 33 + (this$static.digits[i] & -1);
  }
  this$static.hashCode_0 = this$static.hashCode_0 * this$static.sign;
  return this$static.hashCode_0;
}

function $longValue(this$static){
  var value_0;
  value_0 = this$static.numberLength > 1?fromBits_0(this$static.digits[0], this$static.digits[1]):fromBits_0(this$static.digits[0], 0);
  return this$static.sign > 0?value_0:neg_0(value_0);
}

function $multiply_0(this$static, val){
  if (val.sign == 0 || this$static.sign == 0) {
    return ZERO_0;
  }
  return $clinit_Multiplication() , karatsuba(this$static, val);
}

function $negate_0(this$static){
  return this$static.sign == 0?this$static:new BigInteger_1(-this$static.sign, this$static.numberLength, this$static.digits);
}

function $pow(this$static, exp_0){
  var x_0;
  if (exp_0 < 0) {
    throw toJs(new ArithmeticException('Negative exponent'));
  }
  if (exp_0 == 0) {
    return ONE_0;
  }
   else if (exp_0 == 1 || $equals_2(this$static, ONE_0) || $equals_2(this$static, ZERO_0)) {
    return this$static;
  }
  if (!$testBit(this$static, 0)) {
    x_0 = 1;
    while (!$testBit(this$static, x_0)) {
      ++x_0;
    }
    return $multiply_0(getPowerOfTwo(x_0 * exp_0), $pow($shiftRight(this$static, x_0), exp_0));
  }
  return pow_0(this$static, exp_0);
}

function $shiftLeft(this$static, n){
  if (n == 0 || this$static.sign == 0) {
    return this$static;
  }
  return n > 0?shiftLeft(this$static, n):shiftRight(this$static, -n);
}

function $shiftRight(this$static, n){
  if (n == 0 || this$static.sign == 0) {
    return this$static;
  }
  return n > 0?shiftRight(this$static, n):shiftLeft(this$static, -n);
}

function $testBit(this$static, n){
  var digit, firstNonZeroDigit, intCount;
  if (n == 0) {
    return (this$static.digits[0] & 1) != 0;
  }
  if (n < 0) {
    throw toJs(new ArithmeticException('Negative bit address'));
  }
  intCount = n >> 5;
  if (intCount >= this$static.numberLength) {
    return this$static.sign < 0;
  }
  digit = this$static.digits[intCount];
  n = 1 << (n & 31);
  if (this$static.sign < 0) {
    firstNonZeroDigit = $getFirstNonzeroDigit(this$static);
    if (intCount < firstNonZeroDigit) {
      return false;
    }
     else 
      firstNonZeroDigit == intCount?(digit = -digit):(digit = ~digit);
  }
  return (digit & n) != 0;
}

function BigInteger(sign, bits){
  $clinit_BigInteger();
  BigInteger_1.call(this, sign, 1, stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_2, 20, 15, [bits]));
}

function BigInteger_0(lowBits, highBits){
  BigInteger_1.call(this, 1, 2, stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_2, 20, 15, [lowBits, highBits]));
}

function BigInteger_1(sign, numberLength, digits){
  $clinit_BigInteger();
  this.sign = sign;
  this.numberLength = numberLength;
  this.digits = digits;
}

function BigInteger_2(digits){
  $clinit_BigInteger();
  if (digits.length == 0) {
    this.sign = 0;
    this.numberLength = 1;
    this.digits = stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_2, 20, 15, [0]);
  }
   else {
    this.sign = 1;
    this.numberLength = digits.length;
    this.digits = digits;
    $cutOffLeadingZeroes(this);
  }
}

function fromBits(bits){
  $clinit_BigInteger();
  var highBits, lowBits;
  lowBits = toInt_0(bits);
  highBits = toInt_0(shru_0(bits, 32));
  if (highBits != 0) {
    return new BigInteger_0(lowBits, highBits);
  }
  if (lowBits > 10 || lowBits < 0) {
    return new BigInteger(1, lowBits);
  }
  return SMALL_VALUES[lowBits];
}

function getPowerOfTwo(exp_0){
  var bitN, intCount, resDigits;
  if (exp_0 < TWO_POWS.length) {
    return TWO_POWS[exp_0];
  }
  intCount = exp_0 >> 5;
  bitN = exp_0 & 31;
  resDigits = initUnidimensionalArray(I_classLit, $intern_2, 20, intCount + 1, 15, 1);
  resDigits[intCount] = 1 << bitN;
  return new BigInteger_1(1, intCount + 1, resDigits);
}

function valueOf_10(val){
  $clinit_BigInteger();
  return compare_0(val, 0) >= 0?fromBits(val):$negate_0(fromBits(neg_0(val)));
}

defineClass(10, 53, {3:1, 5:1, 53:1, 10:1}, BigInteger, BigInteger_0, BigInteger_1, BigInteger_2);
_.doubleValue = function doubleValue_5(){
  return __parseAndValidateDouble(toDecimalScaledString_0(this, 0));
}
;
_.equals_0 = function equals_14(x_0){
  return $equals_2(this, x_0);
}
;
_.hashCode_1 = function hashCode_17(){
  return $hashCode_2(this);
}
;
_.longValue = function longValue_6(){
  return $longValue(this);
}
;
_.toString_0 = function toString_23(){
  return toDecimalScaledString_0(this, 0);
}
;
_.firstNonzeroDigit = -2;
_.hashCode_0 = 0;
_.numberLength = 0;
_.sign = 0;
var MINUS_ONE, ONE_0, SMALL_VALUES, TEN, TWO_POWS, ZERO_0;
var Ljava_math_BigInteger_2_classLit = createForClass('java.math', 'BigInteger', 10);
function bitLength_1(val){
  var bLength, highDigit, i;
  if (val.sign == 0) {
    return 0;
  }
  bLength = val.numberLength << 5;
  highDigit = val.digits[val.numberLength - 1];
  if (val.sign < 0) {
    i = $getFirstNonzeroDigit(val);
    if (i == val.numberLength - 1) {
      --highDigit;
      highDigit = highDigit | 0;
    }
  }
  bLength -= numberOfLeadingZeros_0(highDigit);
  return bLength;
}

function shiftLeft(source, count){
  var intCount, resDigits, resLength, result;
  intCount = count >> 5;
  count &= 31;
  resLength = source.numberLength + intCount + (count == 0?0:1);
  resDigits = initUnidimensionalArray(I_classLit, $intern_2, 20, resLength, 15, 1);
  shiftLeft_0(resDigits, source.digits, intCount, count);
  result = new BigInteger_1(source.sign, resLength, resDigits);
  $cutOffLeadingZeroes(result);
  return result;
}

function shiftLeft_0(result, source, intCount, count){
  var i, i0, rightShiftCount;
  if (count == 0) {
    arraycopy(source, 0, result, intCount, result.length - intCount);
  }
   else {
    rightShiftCount = 32 - count;
    result[result.length - 1] = 0;
    for (i0 = result.length - 1; i0 > intCount; i0--) {
      result[i0] |= source[i0 - intCount - 1] >>> rightShiftCount;
      result[i0 - 1] = source[i0 - intCount - 1] << count;
    }
  }
  for (i = 0; i < intCount; i++) {
    result[i] = 0;
  }
}

function shiftLeftOneBit(result, source, srcLen){
  var carry, i, val;
  carry = 0;
  for (i = 0; i < srcLen; i++) {
    val = source[i];
    result[i] = val << 1 | carry;
    carry = val >>> 31;
  }
  carry != 0 && (result[srcLen] = carry);
}

function shiftRight(source, count){
  var i, intCount, resDigits, resLength, result;
  intCount = count >> 5;
  count &= 31;
  if (intCount >= source.numberLength) {
    return source.sign < 0?($clinit_BigInteger() , MINUS_ONE):($clinit_BigInteger() , ZERO_0);
  }
  resLength = source.numberLength - intCount;
  resDigits = initUnidimensionalArray(I_classLit, $intern_2, 20, resLength + 1, 15, 1);
  shiftRight_0(resDigits, resLength, source.digits, intCount, count);
  if (source.sign < 0) {
    for (i = 0; i < intCount && source.digits[i] == 0; i++)
    ;
    if (i < intCount || count > 0 && source.digits[i] << 32 - count != 0) {
      for (i = 0; i < resLength && resDigits[i] == -1; i++) {
        resDigits[i] = 0;
      }
      i == resLength && ++resLength;
      ++resDigits[i];
    }
  }
  result = new BigInteger_1(source.sign, resLength, resDigits);
  $cutOffLeadingZeroes(result);
  return result;
}

function shiftRight_0(result, resultLen, source, intCount, count){
  var allZero, i, leftShiftCount;
  allZero = true;
  for (i = 0; i < intCount; i++) {
    allZero = allZero & source[i] == 0;
  }
  if (count == 0) {
    arraycopy(source, intCount, result, 0, resultLen);
    i = resultLen;
  }
   else {
    leftShiftCount = 32 - count;
    allZero = allZero & source[i] << leftShiftCount == 0;
    for (i = 0; i < resultLen - 1; i++) {
      result[i] = source[i + intCount] >>> count | source[i + intCount + 1] << leftShiftCount;
    }
    result[i] = source[i + intCount] >>> count;
    ++i;
  }
  return allZero;
}

function divideLongByBillion(a){
  var aPos, quot, rem;
  if (compare_0(a, 0) >= 0) {
    quot = div_0(a, $intern_17);
    rem = mod(a, $intern_17);
  }
   else {
    aPos = shru_0(a, 1);
    quot = div_0(aPos, 500000000);
    rem = mod(aPos, 500000000);
    rem = add_2(shl_0(rem, 1), and_0(a, 1));
  }
  return or_0(shl_0(rem, 32), and_0(quot, $intern_36));
}

function toDecimalScaledString(value_0, scale){
  var currentChar, endPoint, exponent, insertPoint, j, j0, negNumber, prev, resLengthInChars, result, result1, result10, startPoint, v;
  negNumber = compare_0(value_0, 0) < 0;
  negNumber && (value_0 = neg_0(value_0));
  if (compare_0(value_0, 0) == 0) {
    switch (scale) {
      case 0:
        return '0';
      case 1:
        return '0.0';
      case 2:
        return '0.00';
      case 3:
        return '0.000';
      case 4:
        return '0.0000';
      case 5:
        return '0.00000';
      case 6:
        return '0.000000';
      default:result10 = new StringBuilder;
        scale < 0?(result10.string += '0E+' , result10):(result10.string += '0E' , result10);
        result10.string += scale == $intern_34?'2147483648':'' + -scale;
        return result10.string;
    }
  }
  resLengthInChars = 18;
  result = initUnidimensionalArray(C_classLit, $intern_2, 20, resLengthInChars + 1, 15, 1);
  currentChar = resLengthInChars;
  v = value_0;
  do {
    prev = v;
    v = div_0(v, 10);
    result[--currentChar] = toInt_0(add_2(48, sub_1(prev, mul_0(v, 10)))) & $intern_11;
  }
   while (compare_0(v, 0) != 0);
  exponent = sub_1(sub_1(sub_1(resLengthInChars, currentChar), scale), 1);
  if (scale == 0) {
    negNumber && (result[--currentChar] = 45);
    return valueOf_7(result, currentChar, resLengthInChars - currentChar);
  }
  if (scale > 0 && compare_0(exponent, -6) >= 0) {
    if (compare_0(exponent, 0) >= 0) {
      insertPoint = currentChar + toInt_0(exponent);
      for (j0 = resLengthInChars - 1; j0 >= insertPoint; j0--) {
        result[j0 + 1] = result[j0];
      }
      result[++insertPoint] = 46;
      negNumber && (result[--currentChar] = 45);
      return valueOf_7(result, currentChar, resLengthInChars - currentChar + 1);
    }
    for (j = 2; lt(j, add_2(neg_0(exponent), 1)); j++) {
      result[--currentChar] = 48;
    }
    result[--currentChar] = 46;
    result[--currentChar] = 48;
    negNumber && (result[--currentChar] = 45);
    return valueOf_7(result, currentChar, resLengthInChars - currentChar);
  }
  startPoint = currentChar + 1;
  endPoint = resLengthInChars;
  result1 = new StringBuilder_0;
  negNumber && (result1.string += '-' , result1);
  if (endPoint - startPoint >= 1) {
    $append_1(result1, result[currentChar]);
    result1.string += '.';
    result1.string += valueOf_7(result, currentChar + 1, resLengthInChars - currentChar - 1);
  }
   else {
    result1.string += valueOf_7(result, currentChar, resLengthInChars - currentChar);
  }
  result1.string += 'E';
  compare_0(exponent, 0) > 0 && (result1.string += '+' , result1);
  result1.string += '' + toString_7(exponent);
  return result1.string;
}

function toDecimalScaledString_0(val, scale){
  var currentChar, delta, digits, endPoint, exponent, highDigit, i, i1, insertPoint, j, j0, negNumber, numberLength, prev, previous, res, resDigit, resLengthInChars, result, result1, result10, result11, sign, startPoint, temp, temp1, tempLen, v;
  sign = val.sign;
  numberLength = val.numberLength;
  digits = val.digits;
  if (sign == 0) {
    switch (scale) {
      case 0:
        return '0';
      case 1:
        return '0.0';
      case 2:
        return '0.00';
      case 3:
        return '0.000';
      case 4:
        return '0.0000';
      case 5:
        return '0.00000';
      case 6:
        return '0.000000';
      default:result10 = new StringBuilder;
        scale < 0?(result10.string += '0E+' , result10):(result10.string += '0E' , result10);
        result10.string += -scale;
        return result10.string;
    }
  }
  resLengthInChars = numberLength * 10 + 1 + 7;
  result = initUnidimensionalArray(C_classLit, $intern_2, 20, resLengthInChars + 1, 15, 1);
  currentChar = resLengthInChars;
  if (numberLength == 1) {
    highDigit = digits[0];
    if (highDigit < 0) {
      v = and_0(highDigit, $intern_36);
      do {
        prev = v;
        v = div_0(v, 10);
        result[--currentChar] = 48 + toInt_0(sub_1(prev, mul_0(v, 10))) & $intern_11;
      }
       while (compare_0(v, 0) != 0);
    }
     else {
      v = highDigit;
      do {
        prev = v;
        v = v / 10 | 0;
        result[--currentChar] = 48 + (prev - v * 10) & $intern_11;
      }
       while (v != 0);
    }
  }
   else {
    temp = initUnidimensionalArray(I_classLit, $intern_2, 20, numberLength, 15, 1);
    tempLen = numberLength;
    arraycopy(digits, 0, temp, 0, tempLen);
    BIG_LOOP: while (true) {
      result11 = 0;
      for (i1 = tempLen - 1; i1 >= 0; i1--) {
        temp1 = add_2(shl_0(result11, 32), and_0(temp[i1], $intern_36));
        res = divideLongByBillion(temp1);
        temp[i1] = toInt_0(res);
        result11 = toInt_0(shr_0(res, 32));
      }
      resDigit = toInt_0(result11);
      previous = currentChar;
      do {
        result[--currentChar] = 48 + resDigit % 10 & $intern_11;
      }
       while ((resDigit = resDigit / 10 | 0) != 0 && currentChar != 0);
      delta = 9 - previous + currentChar;
      for (i = 0; i < delta && currentChar > 0; i++) {
        result[--currentChar] = 48;
      }
      j = tempLen - 1;
      for (; temp[j] == 0; j--) {
        if (j == 0) {
          break BIG_LOOP;
        }
      }
      tempLen = j + 1;
    }
    while (result[currentChar] == 48) {
      ++currentChar;
    }
  }
  negNumber = sign < 0;
  exponent = resLengthInChars - currentChar - scale - 1;
  if (scale == 0) {
    negNumber && (result[--currentChar] = 45);
    return valueOf_7(result, currentChar, resLengthInChars - currentChar);
  }
  if (scale > 0 && exponent >= -6) {
    if (exponent >= 0) {
      insertPoint = currentChar + exponent;
      for (j0 = resLengthInChars - 1; j0 >= insertPoint; j0--) {
        result[j0 + 1] = result[j0];
      }
      result[++insertPoint] = 46;
      negNumber && (result[--currentChar] = 45);
      return valueOf_7(result, currentChar, resLengthInChars - currentChar + 1);
    }
    for (j = 2; j < -exponent + 1; j++) {
      result[--currentChar] = 48;
    }
    result[--currentChar] = 46;
    result[--currentChar] = 48;
    negNumber && (result[--currentChar] = 45);
    return valueOf_7(result, currentChar, resLengthInChars - currentChar);
  }
  startPoint = currentChar + 1;
  endPoint = resLengthInChars;
  result1 = new StringBuilder_0;
  negNumber && (result1.string += '-' , result1);
  if (endPoint - startPoint >= 1) {
    $append_1(result1, result[currentChar]);
    result1.string += '.';
    result1.string += valueOf_7(result, currentChar + 1, resLengthInChars - currentChar - 1);
  }
   else {
    result1.string += valueOf_7(result, currentChar, resLengthInChars - currentChar);
  }
  result1.string += 'E';
  exponent > 0 && (result1.string += '+' , result1);
  result1.string += '' + exponent;
  return result1.string;
}

function divide(quot, quotLength, a, aLength, b, bLength){
  var borrow, carry, divisorShift, firstDivisorDigit, guessDigit, i, j, k, leftHand, longR, normA, normB, normBLength, product, rOverflowed, rem, res, rightHand;
  normA = initUnidimensionalArray(I_classLit, $intern_2, 20, aLength + 1, 15, 1);
  normB = initUnidimensionalArray(I_classLit, $intern_2, 20, bLength + 1, 15, 1);
  normBLength = bLength;
  divisorShift = numberOfLeadingZeros_0(b[bLength - 1]);
  if (divisorShift != 0) {
    shiftLeft_0(normB, b, 0, divisorShift);
    shiftLeft_0(normA, a, 0, divisorShift);
  }
   else {
    arraycopy(a, 0, normA, 0, aLength);
    arraycopy(b, 0, normB, 0, bLength);
  }
  firstDivisorDigit = normB[normBLength - 1];
  i = quotLength - 1;
  j = aLength;
  while (i >= 0) {
    guessDigit = 0;
    if (normA[j] == firstDivisorDigit) {
      guessDigit = -1;
    }
     else {
      product = add_2(shl_0(and_0(normA[j], $intern_36), 32), and_0(normA[j - 1], $intern_36));
      res = divideLongByInt(product, firstDivisorDigit);
      guessDigit = toInt_0(res);
      rem = toInt_0(shr_0(res, 32));
      if (guessDigit != 0) {
        leftHand = 0;
        rightHand = 0;
        rOverflowed = false;
        ++guessDigit;
        do {
          --guessDigit;
          if (rOverflowed) {
            break;
          }
          leftHand = mul_0(and_0(guessDigit, $intern_36), and_0(normB[normBLength - 2], $intern_36));
          rightHand = add_2(shl_0(rem, 32), and_0(normA[j - 2], $intern_36));
          longR = add_2(and_0(rem, $intern_36), and_0(firstDivisorDigit, $intern_36));
          numberOfLeadingZeros_0(toInt_0(shru_0(longR, 32))) < 32?(rOverflowed = true):(rem = toInt_0(longR));
        }
         while (gt(xor_0(leftHand, $intern_37), xor_0(rightHand, $intern_37)));
      }
    }
    if (guessDigit != 0) {
      borrow = multiplyAndSubtract(normA, j - normBLength, normB, normBLength, guessDigit);
      if (borrow != 0) {
        --guessDigit;
        carry = 0;
        for (k = 0; k < normBLength; k++) {
          carry = add_2(carry, add_2(and_0(normA[j - normBLength + k], $intern_36), and_0(normB[k], $intern_36)));
          normA[j - normBLength + k] = toInt_0(carry);
          carry = shru_0(carry, 32);
        }
      }
    }
    quot[i] = guessDigit;
    --j;
    --i;
  }
  if (divisorShift != 0) {
    shiftRight_0(normB, normBLength, normA, 0, divisorShift);
    return normB;
  }
  arraycopy(normA, 0, normB, 0, bLength);
  return normA;
}

function divideArrayByInt(dest, src_0, srcLength, divisor){
  var aPos, bLong, bPos, i, quot, rem, temp;
  rem = 0;
  bLong = and_0(divisor, $intern_36);
  for (i = srcLength - 1; i >= 0; i--) {
    temp = or_0(shl_0(rem, 32), and_0(src_0[i], $intern_36));
    if (compare_0(temp, 0) >= 0) {
      quot = div_0(temp, bLong);
      rem = mod(temp, bLong);
    }
     else {
      aPos = shru_0(temp, 1);
      bPos = divisor >>> 1;
      quot = div_0(aPos, bPos);
      rem = mod(aPos, bPos);
      rem = add_2(shl_0(rem, 1), and_0(temp, 1));
      if ((divisor & 1) != 0) {
        if (compare_0(quot, rem) <= 0) {
          rem = sub_1(rem, quot);
        }
         else {
          if (lte(sub_1(quot, rem), bLong)) {
            rem = add_2(rem, sub_1(bLong, quot));
            quot = sub_1(quot, 1);
          }
           else {
            rem = add_2(rem, sub_1(shl_0(bLong, 1), quot));
            quot = sub_1(quot, 2);
          }
        }
      }
    }
    dest[i] = toInt_0(and_0(quot, $intern_36));
  }
  return toInt_0(rem);
}

function divideLongByInt(a, b){
  var aPos, bLong, bPos, quot, rem;
  bLong = and_0(b, $intern_36);
  if (compare_0(a, 0) >= 0) {
    quot = div_0(a, bLong);
    rem = mod(a, bLong);
  }
   else {
    aPos = shru_0(a, 1);
    bPos = b >>> 1;
    quot = div_0(aPos, bPos);
    rem = mod(aPos, bPos);
    rem = add_2(shl_0(rem, 1), and_0(a, 1));
    if ((b & 1) != 0) {
      if (compare_0(quot, rem) <= 0) {
        rem = sub_1(rem, quot);
      }
       else {
        if (lte(sub_1(quot, rem), bLong)) {
          rem = add_2(rem, sub_1(bLong, quot));
          quot = sub_1(quot, 1);
        }
         else {
          rem = add_2(rem, sub_1(shl_0(bLong, 1), quot));
          quot = sub_1(quot, 2);
        }
      }
    }
  }
  return or_0(shl_0(rem, 32), and_0(quot, $intern_36));
}

function multiplyAndSubtract(a, start_0, b, bLen, c){
  var carry0, carry1, i;
  carry0 = 0;
  carry1 = 0;
  for (i = 0; i < bLen; i++) {
    carry0 = ($clinit_Multiplication() , add_2(mul_0(and_0(b[i], $intern_36), and_0(c, $intern_36)), and_0(toInt_0(carry0), $intern_36)));
    carry1 = add_2(sub_1(and_0(a[start_0 + i], $intern_36), and_0(carry0, $intern_36)), carry1);
    a[start_0 + i] = toInt_0(carry1);
    carry1 = shr_0(carry1, 32);
    carry0 = shru_0(carry0, 32);
  }
  carry1 = add_2(sub_1(and_0(a[start_0 + bLen], $intern_36), carry0), carry1);
  a[start_0 + bLen] = toInt_0(carry1);
  return toInt_0(shr_0(carry1, 32));
}

function add_3(op1, op2){
  var a, b, cmp, op1Len, op1Sign, op2Len, op2Sign, res, res0, resDigits, resSign, valueHi, valueLo;
  op1Sign = op1.sign;
  op2Sign = op2.sign;
  if (op1Sign == 0) {
    return op2;
  }
  if (op2Sign == 0) {
    return op1;
  }
  op1Len = op1.numberLength;
  op2Len = op2.numberLength;
  if (op1Len + op2Len == 2) {
    a = and_0(op1.digits[0], $intern_36);
    b = and_0(op2.digits[0], $intern_36);
    if (op1Sign == op2Sign) {
      res0 = add_2(a, b);
      valueLo = toInt_0(res0);
      valueHi = toInt_0(shru_0(res0, 32));
      return valueHi == 0?new BigInteger(op1Sign, valueLo):new BigInteger_1(op1Sign, 2, stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_2, 20, 15, [valueLo, valueHi]));
    }
    return $clinit_BigInteger() , gte_0(op1Sign < 0?sub_1(b, a):sub_1(a, b), 0)?fromBits(op1Sign < 0?sub_1(b, a):sub_1(a, b)):$negate_0(fromBits(neg_0(op1Sign < 0?sub_1(b, a):sub_1(a, b))));
  }
   else if (op1Sign == op2Sign) {
    resSign = op1Sign;
    resDigits = op1Len >= op2Len?add_4(op1.digits, op1Len, op2.digits, op2Len):add_4(op2.digits, op2Len, op1.digits, op1Len);
  }
   else {
    cmp = op1Len != op2Len?op1Len > op2Len?1:-1:compareArrays(op1.digits, op2.digits, op1Len);
    if (cmp == 0) {
      return $clinit_BigInteger() , ZERO_0;
    }
    if (cmp == 1) {
      resSign = op1Sign;
      resDigits = subtract_0(op1.digits, op1Len, op2.digits, op2Len);
    }
     else {
      resSign = op2Sign;
      resDigits = subtract_0(op2.digits, op2Len, op1.digits, op1Len);
    }
  }
  res = new BigInteger_1(resSign, resDigits.length, resDigits);
  $cutOffLeadingZeroes(res);
  return res;
}

function add_4(a, aSize, b, bSize){
  var res;
  res = initUnidimensionalArray(I_classLit, $intern_2, 20, aSize + 1, 15, 1);
  add_5(res, a, aSize, b, bSize);
  return res;
}

function add_5(res, a, aSize, b, bSize){
  var carry, i;
  carry = add_2(and_0(a[0], $intern_36), and_0(b[0], $intern_36));
  res[0] = toInt_0(carry);
  carry = shr_0(carry, 32);
  if (aSize >= bSize) {
    for (i = 1; i < bSize; i++) {
      carry = add_2(carry, add_2(and_0(a[i], $intern_36), and_0(b[i], $intern_36)));
      res[i] = toInt_0(carry);
      carry = shr_0(carry, 32);
    }
    for (; i < aSize; i++) {
      carry = add_2(carry, and_0(a[i], $intern_36));
      res[i] = toInt_0(carry);
      carry = shr_0(carry, 32);
    }
  }
   else {
    for (i = 1; i < aSize; i++) {
      carry = add_2(carry, add_2(and_0(a[i], $intern_36), and_0(b[i], $intern_36)));
      res[i] = toInt_0(carry);
      carry = shr_0(carry, 32);
    }
    for (; i < bSize; i++) {
      carry = add_2(carry, and_0(b[i], $intern_36));
      res[i] = toInt_0(carry);
      carry = shr_0(carry, 32);
    }
  }
  compare_0(carry, 0) != 0 && (res[i] = toInt_0(carry));
}

function compareArrays(a, b, size_0){
  var i;
  for (i = size_0 - 1; i >= 0 && a[i] === b[i]; i--)
  ;
  return i < 0?0:lt(and_0(a[i], $intern_36), and_0(b[i], $intern_36))?-1:1;
}

function subtract(op1, op2){
  var a, b, cmp, op1Len, op1Sign, op2Len, op2Sign, res, resDigits, resSign;
  op1Sign = op1.sign;
  op2Sign = op2.sign;
  if (op2Sign == 0) {
    return op1;
  }
  if (op1Sign == 0) {
    return op2.sign == 0?op2:new BigInteger_1(-op2.sign, op2.numberLength, op2.digits);
  }
  op1Len = op1.numberLength;
  op2Len = op2.numberLength;
  if (op1Len + op2Len == 2) {
    a = and_0(op1.digits[0], $intern_36);
    b = and_0(op2.digits[0], $intern_36);
    op1Sign < 0 && (a = neg_0(a));
    op2Sign < 0 && (b = neg_0(b));
    return $clinit_BigInteger() , gte_0(sub_1(a, b), 0)?fromBits(sub_1(a, b)):$negate_0(fromBits(neg_0(sub_1(a, b))));
  }
  cmp = op1Len != op2Len?op1Len > op2Len?1:-1:compareArrays(op1.digits, op2.digits, op1Len);
  if (cmp == -1) {
    resSign = -op2Sign;
    resDigits = op1Sign == op2Sign?subtract_0(op2.digits, op2Len, op1.digits, op1Len):add_4(op2.digits, op2Len, op1.digits, op1Len);
  }
   else {
    resSign = op1Sign;
    if (op1Sign == op2Sign) {
      if (cmp == 0) {
        return $clinit_BigInteger() , ZERO_0;
      }
      resDigits = subtract_0(op1.digits, op1Len, op2.digits, op2Len);
    }
     else {
      resDigits = add_4(op1.digits, op1Len, op2.digits, op2Len);
    }
  }
  res = new BigInteger_1(resSign, resDigits.length, resDigits);
  $cutOffLeadingZeroes(res);
  return res;
}

function subtract_0(a, aSize, b, bSize){
  var res;
  res = initUnidimensionalArray(I_classLit, $intern_2, 20, aSize, 15, 1);
  subtract_1(res, a, aSize, b, bSize);
  return res;
}

function subtract_1(res, a, aSize, b, bSize){
  var borrow, i;
  borrow = 0;
  for (i = 0; i < bSize; i++) {
    borrow = add_2(borrow, sub_1(and_0(a[i], $intern_36), and_0(b[i], $intern_36)));
    res[i] = toInt_0(borrow);
    borrow = shr_0(borrow, 32);
  }
  for (; i < aSize; i++) {
    borrow = add_2(borrow, and_0(a[i], $intern_36));
    res[i] = toInt_0(borrow);
    borrow = shr_0(borrow, 32);
  }
}

function $clinit_Multiplication(){
  $clinit_Multiplication = emptyMethod;
  var fivePow, i;
  bigFivePows = initUnidimensionalArray(Ljava_math_BigInteger_2_classLit, $intern_2, 10, 32, 0, 1);
  bigTenPows = initUnidimensionalArray(Ljava_math_BigInteger_2_classLit, $intern_2, 10, 32, 0, 1);
  fivePow = 1;
  for (i = 0; i <= 18; i++) {
    bigFivePows[i] = ($clinit_BigInteger() , compare_0(fivePow, 0) >= 0?fromBits(fivePow):$negate_0(fromBits(neg_0(fivePow))));
    bigTenPows[i] = gte_0(shl_0(fivePow, i), 0)?fromBits(shl_0(fivePow, i)):$negate_0(fromBits(neg_0(shl_0(fivePow, i))));
    fivePow = mul_0(fivePow, 5);
  }
  for (; i < bigTenPows.length; i++) {
    bigFivePows[i] = $multiply_0(bigFivePows[i - 1], bigFivePows[1]);
    bigTenPows[i] = $multiply_0(bigTenPows[i - 1], ($clinit_BigInteger() , TEN));
  }
}

function karatsuba(op1, op2){
  $clinit_Multiplication();
  var lower, lowerOp1, lowerOp2, middle, ndiv2, temp, upper, upperOp1, upperOp2;
  if (op2.numberLength > op1.numberLength) {
    temp = op1;
    op1 = op2;
    op2 = temp;
  }
  if (op2.numberLength < 63) {
    return multiplyPAP(op1, op2);
  }
  ndiv2 = (op1.numberLength & -2) << 4;
  upperOp1 = $shiftRight(op1, ndiv2);
  upperOp2 = $shiftRight(op2, ndiv2);
  lowerOp1 = subtract(op1, $shiftLeft(upperOp1, ndiv2));
  lowerOp2 = subtract(op2, $shiftLeft(upperOp2, ndiv2));
  upper = karatsuba(upperOp1, upperOp2);
  lower = karatsuba(lowerOp1, lowerOp2);
  middle = karatsuba(subtract(upperOp1, lowerOp1), subtract(lowerOp2, upperOp2));
  middle = add_3(add_3(middle, upper), lower);
  middle = $shiftLeft(middle, ndiv2);
  upper = $shiftLeft(upper, ndiv2 << 1);
  return add_3(add_3(upper, middle), lower);
}

function multArraysPAP(aDigits, aLen, bDigits, bLen, resDigits){
  if (aLen == 0 || bLen == 0) {
    return;
  }
  aLen == 1?(resDigits[bLen] = multiplyByInt(resDigits, bDigits, bLen, aDigits[0])):bLen == 1?(resDigits[aLen] = multiplyByInt(resDigits, aDigits, aLen, bDigits[0])):multPAP(aDigits, bDigits, resDigits, aLen, bLen);
}

function multPAP(a, b, t, aLen, bLen){
  var aI, carry, i, j;
  if (maskUndefined(a) === maskUndefined(b) && aLen == bLen) {
    square(a, aLen, t);
    return;
  }
  for (i = 0; i < aLen; i++) {
    carry = 0;
    aI = a[i];
    for (j = 0; j < bLen; j++) {
      carry = add_2(add_2(mul_0(and_0(aI, $intern_36), and_0(b[j], $intern_36)), and_0(t[i + j], $intern_36)), and_0(toInt_0(carry), $intern_36));
      t[i + j] = toInt_0(carry);
      carry = shru_0(carry, 32);
    }
    t[i + bLen] = toInt_0(carry);
  }
}

function multiplyByInt(res, a, aSize, factor){
  var carry, i;
  carry = 0;
  for (i = 0; i < aSize; i++) {
    carry = add_2(mul_0(and_0(a[i], $intern_36), and_0(factor, $intern_36)), and_0(toInt_0(carry), $intern_36));
    res[i] = toInt_0(carry);
    carry = shru_0(carry, 32);
  }
  return toInt_0(carry);
}

function multiplyPAP(a, b){
  var aDigits, aLen, bDigits, bLen, resDigits, resLength, resSign, result, val, valueHi, valueLo;
  aLen = a.numberLength;
  bLen = b.numberLength;
  resLength = aLen + bLen;
  resSign = a.sign != b.sign?-1:1;
  if (resLength == 2) {
    val = mul_0(and_0(a.digits[0], $intern_36), and_0(b.digits[0], $intern_36));
    valueLo = toInt_0(val);
    valueHi = toInt_0(shru_0(val, 32));
    return valueHi == 0?new BigInteger(resSign, valueLo):new BigInteger_1(resSign, 2, stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_2, 20, 15, [valueLo, valueHi]));
  }
  aDigits = a.digits;
  bDigits = b.digits;
  resDigits = initUnidimensionalArray(I_classLit, $intern_2, 20, resLength, 15, 1);
  multArraysPAP(aDigits, aLen, bDigits, bLen, resDigits);
  result = new BigInteger_1(resSign, resLength, resDigits);
  $cutOffLeadingZeroes(result);
  return result;
}

function pow_0(base, exponent){
  $clinit_Multiplication();
  var acc, res;
  res = ($clinit_BigInteger() , ONE_0);
  acc = base;
  for (; exponent > 1; exponent >>= 1) {
    (exponent & 1) != 0 && (res = $multiply_0(res, acc));
    acc.numberLength == 1?(acc = $multiply_0(acc, acc)):(acc = new BigInteger_2(square(acc.digits, acc.numberLength, initUnidimensionalArray(I_classLit, $intern_2, 20, acc.numberLength << 1, 15, 1))));
  }
  res = $multiply_0(res, acc);
  return res;
}

function powerOf10(exp_0){
  $clinit_Multiplication();
  var intExp, longExp, powerOfFive, res;
  intExp = round_int(exp_0);
  if (exp_0 < bigTenPows.length) {
    return bigTenPows[intExp];
  }
   else if (exp_0 <= 50) {
    return $pow(($clinit_BigInteger() , TEN), intExp);
  }
   else if (exp_0 <= 1000) {
    return $shiftLeft($pow(bigFivePows[1], intExp), intExp);
  }
  if (exp_0 > 1000000) {
    throw toJs(new ArithmeticException('power of ten too big'));
  }
  if (exp_0 <= $intern_0) {
    return $shiftLeft($pow(bigFivePows[1], intExp), intExp);
  }
  powerOfFive = $pow(bigFivePows[1], $intern_0);
  res = powerOfFive;
  longExp = fromDouble_0(exp_0 - $intern_0);
  intExp = round_int(exp_0 % $intern_0);
  while (compare_0(longExp, $intern_0) > 0) {
    res = $multiply_0(res, powerOfFive);
    longExp = sub_1(longExp, $intern_0);
  }
  res = $multiply_0(res, $pow(bigFivePows[1], intExp));
  res = $shiftLeft(res, $intern_0);
  longExp = fromDouble_0(exp_0 - $intern_0);
  while (compare_0(longExp, $intern_0) > 0) {
    res = $shiftLeft(res, $intern_0);
    longExp = sub_1(longExp, $intern_0);
  }
  res = $shiftLeft(res, intExp);
  return res;
}

function square(a, aLen, res){
  var carry, i, i0, index_0, j;
  for (i0 = 0; i0 < aLen; i0++) {
    carry = 0;
    for (j = i0 + 1; j < aLen; j++) {
      carry = add_2(add_2(mul_0(and_0(a[i0], $intern_36), and_0(a[j], $intern_36)), and_0(res[i0 + j], $intern_36)), and_0(toInt_0(carry), $intern_36));
      res[i0 + j] = toInt_0(carry);
      carry = shru_0(carry, 32);
    }
    res[i0 + aLen] = toInt_0(carry);
  }
  shiftLeftOneBit(res, res, aLen << 1);
  carry = 0;
  for (i = 0 , index_0 = 0; i < aLen; ++i , index_0++) {
    carry = add_2(add_2(mul_0(and_0(a[i], $intern_36), and_0(a[i], $intern_36)), and_0(res[index_0], $intern_36)), and_0(toInt_0(carry), $intern_36));
    res[index_0] = toInt_0(carry);
    carry = shru_0(carry, 32);
    ++index_0;
    carry = add_2(carry, and_0(res[index_0], $intern_36));
    res[index_0] = toInt_0(carry);
    carry = shru_0(carry, 32);
  }
  return res;
}

var bigFivePows, bigTenPows;
function ParseException(s){
  Exception.call(this, s);
}

defineClass(101, 60, {3:1, 6:1, 101:1}, ParseException);
var Ljava_text_ParseException_2_classLit = createForClass('java.text', 'ParseException', 101);
function $addAll(this$static, c){
  var changed, e, e$iterator, old;
  checkCriticalNotNull(c);
  changed = false;
  for (e$iterator = c.iterator(); e$iterator.hasNext_0();) {
    e = e$iterator.next_1();
    changed = changed | (old = $put_1(this$static.map_0, e, this$static) , old == null);
  }
  return changed;
}

function $advanceToFind(this$static, o, remove){
  var e, iter;
  for (iter = this$static.iterator(); iter.hasNext_0();) {
    e = iter.next_1();
    if (maskUndefined(o) === maskUndefined(e) || o != null && equals_Ljava_lang_Object__Z__devirtual$(o, e)) {
      remove && iter.remove_0();
      return true;
    }
  }
  return false;
}

function $containsAll(this$static, c){
  var e, e$iterator;
  checkCriticalNotNull(c);
  for (e$iterator = c.iterator(); e$iterator.hasNext_0();) {
    e = e$iterator.next_1();
    if (!this$static.contains_0(e)) {
      return false;
    }
  }
  return true;
}

function $toString_2(this$static){
  var e, e$iterator, joiner;
  joiner = new StringJoiner('[', ']');
  for (e$iterator = this$static.iterator(); e$iterator.hasNext_0();) {
    e = e$iterator.next_1();
    $add_8(joiner, maskUndefined(e) === maskUndefined(this$static)?'(this Collection)':e == null?'null':toString_8(e));
  }
  return !joiner.builder?joiner.emptyValue:joiner.suffix.length == 0?joiner.builder.string:joiner.builder.string + ('' + joiner.suffix);
}

defineClass(436, 1, {});
_.add_0 = function add_6(o){
  throw toJs(new UnsupportedOperationException_0('Add not supported on this collection'));
}
;
_.contains_0 = function contains(o){
  return $advanceToFind(this, o, false);
}
;
_.isEmpty_0 = function isEmpty(){
  return this.size_1() == 0;
}
;
_.remove_1 = function remove_12(o){
  return $advanceToFind(this, o, true);
}
;
_.toString_0 = function toString_24(){
  return $toString_2(this);
}
;
var Ljava_util_AbstractCollection_2_classLit = createForClass('java.util', 'AbstractCollection', 436);
function $containsEntry(this$static, entry){
  var key, ourValue, value_0;
  key = entry.getKey();
  value_0 = entry.getValue_0();
  ourValue = this$static.get_0(key);
  if (!(maskUndefined(value_0) === maskUndefined(ourValue) || value_0 != null && equals_Ljava_lang_Object__Z__devirtual$(value_0, ourValue))) {
    return false;
  }
  if (ourValue == null && !this$static.containsKey(key)) {
    return false;
  }
  return true;
}

function $implFindEntry(this$static, key, remove){
  var entry, iter, k;
  for (iter = new AbstractHashMap$EntrySetIterator(this$static.entrySet().this$01); iter.hasNext;) {
    entry = $next_3(iter);
    k = entry.getKey();
    if (maskUndefined(key) === maskUndefined(k) || key != null && equals_Ljava_lang_Object__Z__devirtual$(key, k)) {
      if (remove) {
        entry = new AbstractMap$SimpleEntry(entry.getKey(), entry.getValue_0());
        $remove_7(iter);
      }
      return entry;
    }
  }
  return null;
}

function $toString_3(this$static, o){
  return o === this$static?'(this Map)':o == null?'null':toString_8(o);
}

function getEntryValueOrNull(entry){
  return !entry?null:entry.getValue_0();
}

defineClass(435, 1, {59:1});
_.containsKey = function containsKey(key){
  return !!$implFindEntry(this, key, false);
}
;
_.equals_0 = function equals_15(obj){
  var entry, entry$iterator, otherMap;
  if (obj === this) {
    return true;
  }
  if (!instanceOf(obj, 59)) {
    return false;
  }
  otherMap = castTo(obj, 59);
  if (this.size_1() != otherMap.size_1()) {
    return false;
  }
  for (entry$iterator = new AbstractHashMap$EntrySetIterator(otherMap.entrySet().this$01); entry$iterator.hasNext;) {
    entry = $next_3(entry$iterator);
    if (!$containsEntry(this, entry)) {
      return false;
    }
  }
  return true;
}
;
_.get_0 = function get_2(key){
  return getEntryValueOrNull($implFindEntry(this, key, false));
}
;
_.hashCode_1 = function hashCode_18(){
  return hashCode_23(this.entrySet());
}
;
_.isEmpty_0 = function isEmpty_0(){
  return this.size_1() == 0;
}
;
_.put = function put(key, value_0){
  throw toJs(new UnsupportedOperationException_0('Put not supported on this map'));
}
;
_.remove_2 = function remove_13(key){
  return getEntryValueOrNull($implFindEntry(this, key, true));
}
;
_.size_1 = function size_1(){
  return $size(this.entrySet().this$01);
}
;
_.toString_0 = function toString_25(){
  var entry, entry$iterator, joiner;
  joiner = new StringJoiner('{', '}');
  for (entry$iterator = new AbstractHashMap$EntrySetIterator(this.entrySet().this$01); entry$iterator.hasNext;) {
    entry = $next_3(entry$iterator);
    $add_8(joiner, $toString_3(this, entry.getKey()) + '=' + $toString_3(this, entry.getValue_0()));
  }
  return !joiner.builder?joiner.emptyValue:joiner.suffix.length == 0?joiner.builder.string:joiner.builder.string + ('' + joiner.suffix);
}
;
var Ljava_util_AbstractMap_2_classLit = createForClass('java.util', 'AbstractMap', 435);
function $containsKey(this$static, key){
  return instanceOfString(key)?$hasStringValue(this$static, key):!!$getEntry(this$static.hashCodeMap, key);
}

function $containsValue(this$static, value_0){
  return $containsValue_0(this$static, value_0, this$static.stringMap) || $containsValue_0(this$static, value_0, this$static.hashCodeMap);
}

function $containsValue_0(this$static, value_0, entries){
  var entry, entry$iterator;
  for (entry$iterator = entries.iterator(); entry$iterator.hasNext_0();) {
    entry = castTo(entry$iterator.next_1(), 47);
    if (this$static.equals_1(value_0, entry.getValue_0())) {
      return true;
    }
  }
  return false;
}

function $get_1(this$static, key){
  return instanceOfString(key)?$getStringValue(this$static, key):getEntryValueOrNull($getEntry(this$static.hashCodeMap, key));
}

function $getStringValue(this$static, key){
  return key == null?getEntryValueOrNull($getEntry(this$static.hashCodeMap, null)):$get_3(this$static.stringMap, key);
}

function $hasStringValue(this$static, key){
  return key == null?!!$getEntry(this$static.hashCodeMap, null):$contains_1(this$static.stringMap, key);
}

function $put_1(this$static, key, value_0){
  return instanceOfString(key)?$putStringValue(this$static, key, value_0):$put_2(this$static.hashCodeMap, key, value_0);
}

function $putStringValue(this$static, key, value_0){
  return key == null?$put_2(this$static.hashCodeMap, null, value_0):$put_3(this$static.stringMap, key, value_0);
}

function $remove_6(this$static, key){
  return instanceOfString(key)?key == null?$remove_13(this$static.hashCodeMap, null):$remove_14(this$static.stringMap, key):$remove_13(this$static.hashCodeMap, key);
}

function $reset(this$static){
  this$static.hashCodeMap = new InternalHashCodeMap(this$static);
  this$static.stringMap = new InternalStringMap(this$static);
  ++this$static.modCount;
}

function $size(this$static){
  return this$static.hashCodeMap.size_0 + this$static.stringMap.size_0;
}

function AbstractHashMap(){
  $reset(this);
}

defineClass(130, 435, {59:1});
_.containsKey = function containsKey_0(key){
  return $containsKey(this, key);
}
;
_.entrySet = function entrySet(){
  return new AbstractHashMap$EntrySet(this);
}
;
_.get_0 = function get_3(key){
  return $get_1(this, key);
}
;
_.put = function put_0(key, value_0){
  return $put_1(this, key, value_0);
}
;
_.remove_2 = function remove_14(key){
  return $remove_6(this, key);
}
;
_.size_1 = function size_2(){
  return $size(this);
}
;
_.modCount = 0;
var Ljava_util_AbstractHashMap_2_classLit = createForClass('java.util', 'AbstractHashMap', 130);
defineClass(437, 436, $intern_38);
_.equals_0 = function equals_16(o){
  var other;
  if (o === this) {
    return true;
  }
  if (!instanceOf(o, 90)) {
    return false;
  }
  other = castTo(o, 90);
  if (other.size_1() != this.size_1()) {
    return false;
  }
  return $containsAll(this, other);
}
;
_.hashCode_1 = function hashCode_19(){
  return hashCode_23(this);
}
;
var Ljava_util_AbstractSet_2_classLit = createForClass('java.util', 'AbstractSet', 437);
function $contains(this$static, o){
  if (instanceOf(o, 47)) {
    return $containsEntry(this$static.this$01, castTo(o, 47));
  }
  return false;
}

function AbstractHashMap$EntrySet(this$0){
  this.this$01 = this$0;
}

defineClass(63, 437, $intern_38, AbstractHashMap$EntrySet);
_.contains_0 = function contains_0(o){
  return $contains(this, o);
}
;
_.iterator = function iterator_4(){
  return new AbstractHashMap$EntrySetIterator(this.this$01);
}
;
_.remove_1 = function remove_15(entry){
  var key;
  if ($contains(this, entry)) {
    key = castTo(entry, 47).getKey();
    $remove_6(this.this$01, key);
    return true;
  }
  return false;
}
;
_.size_1 = function size_3(){
  return $size(this.this$01);
}
;
var Ljava_util_AbstractHashMap$EntrySet_2_classLit = createForClass('java.util', 'AbstractHashMap/EntrySet', 63);
function $computeHasNext(this$static){
  if (this$static.current.hasNext_0()) {
    return true;
  }
  if (this$static.current != this$static.stringMapEntries) {
    return false;
  }
  this$static.current = new InternalHashCodeMap$1(this$static.this$01.hashCodeMap);
  return this$static.current.hasNext_0();
}

function $next_3(this$static){
  var rv;
  checkCriticalConcurrentModification(this$static.this$01.modCount, this$static.lastModCount);
  checkCriticalElement(this$static.hasNext);
  this$static.last = this$static.current;
  rv = castTo(this$static.current.next_1(), 47);
  this$static.hasNext = $computeHasNext(this$static);
  return rv;
}

function $remove_7(this$static){
  checkCriticalState(!!this$static.last);
  checkCriticalConcurrentModification(this$static.this$01.modCount, this$static.lastModCount);
  this$static.last.remove_0();
  this$static.last = null;
  this$static.hasNext = $computeHasNext(this$static);
  this$static.lastModCount = this$static.this$01.modCount;
}

function AbstractHashMap$EntrySetIterator(this$0){
  this.this$01 = this$0;
  this.stringMapEntries = new InternalStringMap$1(this.this$01.stringMap);
  this.current = this.stringMapEntries;
  this.hasNext = $computeHasNext(this);
  this.lastModCount = this.this$01.modCount;
}

defineClass(42, 1, {}, AbstractHashMap$EntrySetIterator);
_.next_1 = function next_4(){
  return $next_3(this);
}
;
_.hasNext_0 = function hasNext_3(){
  return this.hasNext;
}
;
_.remove_0 = function remove_16(){
  $remove_7(this);
}
;
_.hasNext = false;
_.lastModCount = 0;
var Ljava_util_AbstractHashMap$EntrySetIterator_2_classLit = createForClass('java.util', 'AbstractHashMap/EntrySetIterator', 42);
function $equals_3(this$static, o){
  var elem, elem$iterator, elemOther, iterOther, other;
  if (maskUndefined(o) === maskUndefined(this$static)) {
    return true;
  }
  if (!instanceOf(o, 32)) {
    return false;
  }
  other = castTo(o, 32);
  if (this$static.size_1() != other.size_1()) {
    return false;
  }
  iterOther = other.iterator();
  for (elem$iterator = this$static.iterator(); elem$iterator.hasNext_0();) {
    elem = elem$iterator.next_1();
    elemOther = iterOther.next_1();
    if (!(maskUndefined(elem) === maskUndefined(elemOther) || elem != null && equals_Ljava_lang_Object__Z__devirtual$(elem, elemOther))) {
      return false;
    }
  }
  return true;
}

function $indexOf_2(this$static, toFind){
  var i, n;
  for (i = 0 , n = this$static.size_1(); i < n; ++i) {
    if (equals_25(toFind, this$static.get_1(i))) {
      return i;
    }
  }
  return -1;
}

defineClass(442, 436, $intern_39);
_.add_1 = function add_7(index_0, element){
  throw toJs(new UnsupportedOperationException_0('Add not supported on this list'));
}
;
_.add_0 = function add_8(obj){
  this.add_1(this.size_1(), obj);
  return true;
}
;
_.equals_0 = function equals_17(o){
  return $equals_3(this, o);
}
;
_.hashCode_1 = function hashCode_20(){
  return hashCode_24(this);
}
;
_.iterator = function iterator_5(){
  return new AbstractList$IteratorImpl(this);
}
;
_.listIterator = function listIterator(){
  return this.listIterator_0(0);
}
;
_.listIterator_0 = function listIterator_0(from){
  return new AbstractList$ListIteratorImpl(this, from);
}
;
_.remove_3 = function remove_17(index_0){
  throw toJs(new UnsupportedOperationException_0('Remove not supported on this list'));
}
;
var Ljava_util_AbstractList_2_classLit = createForClass('java.util', 'AbstractList', 442);
function $remove_8(this$static){
  checkCriticalState(this$static.last != -1);
  this$static.this$01_0.remove_3(this$static.last);
  this$static.i = this$static.last;
  this$static.last = -1;
}

function AbstractList$IteratorImpl(this$0){
  this.this$01_0 = this$0;
}

defineClass(149, 1, {}, AbstractList$IteratorImpl);
_.hasNext_0 = function hasNext_4(){
  return this.i < this.this$01_0.size_1();
}
;
_.next_1 = function next_5(){
  checkCriticalElement(this.i < this.this$01_0.size_1());
  return this.this$01_0.get_1(this.last = this.i++);
}
;
_.remove_0 = function remove_18(){
  $remove_8(this);
}
;
_.i = 0;
_.last = -1;
var Ljava_util_AbstractList$IteratorImpl_2_classLit = createForClass('java.util', 'AbstractList/IteratorImpl', 149);
function $previous(this$static){
  checkCriticalElement(this$static.i > 0);
  return this$static.this$01.get_1(this$static.last = --this$static.i);
}

function AbstractList$ListIteratorImpl(this$0, start_0){
  this.this$01 = this$0;
  AbstractList$IteratorImpl.call(this, this$0);
  checkCriticalPositionIndex(start_0, this$0.size_1());
  this.i = start_0;
}

defineClass(114, 149, {}, AbstractList$ListIteratorImpl);
_.remove_0 = function remove_19(){
  $remove_8(this);
}
;
_.add_2 = function add_9(o){
  this.this$01.add_1(this.i, o);
  ++this.i;
  this.last = -1;
}
;
_.hasPrevious = function hasPrevious(){
  return this.i > 0;
}
;
_.previous = function previous_0(){
  return $previous(this);
}
;
var Ljava_util_AbstractList$ListIteratorImpl_2_classLit = createForClass('java.util', 'AbstractList/ListIteratorImpl', 114);
function AbstractList$SubList(wrapped, fromIndex, toIndex){
  checkCriticalPositionIndexes(fromIndex, toIndex, wrapped.array.length);
  this.wrapped = wrapped;
  this.fromIndex = fromIndex;
  this.size_0 = toIndex - fromIndex;
}

defineClass(150, 442, $intern_39, AbstractList$SubList);
_.add_1 = function add_10(index_0, element){
  checkCriticalPositionIndex(index_0, this.size_0);
  $add_5(this.wrapped, this.fromIndex + index_0, element);
  ++this.size_0;
}
;
_.get_1 = function get_4(index_0){
  checkCriticalElementIndex(index_0, this.size_0);
  return $get_2(this.wrapped, this.fromIndex + index_0);
}
;
_.remove_3 = function remove_20(index_0){
  var result;
  checkCriticalElementIndex(index_0, this.size_0);
  result = $remove_9(this.wrapped, this.fromIndex + index_0);
  --this.size_0;
  return result;
}
;
_.size_1 = function size_4(){
  return this.size_0;
}
;
_.fromIndex = 0;
_.size_0 = 0;
var Ljava_util_AbstractList$SubList_2_classLit = createForClass('java.util', 'AbstractList/SubList', 150);
function AbstractMap$1(this$0){
  this.this$01 = this$0;
}

defineClass(132, 437, $intern_38, AbstractMap$1);
_.contains_0 = function contains_1(key){
  return $containsKey(this.this$01, key);
}
;
_.iterator = function iterator_6(){
  var outerIter;
  return outerIter = new AbstractHashMap$EntrySetIterator((new AbstractHashMap$EntrySet(this.this$01)).this$01) , new AbstractMap$1$1(outerIter);
}
;
_.remove_1 = function remove_21(key){
  if ($containsKey(this.this$01, key)) {
    $remove_6(this.this$01, key);
    return true;
  }
  return false;
}
;
_.size_1 = function size_5(){
  return $size(this.this$01);
}
;
var Ljava_util_AbstractMap$1_2_classLit = createForClass('java.util', 'AbstractMap/1', 132);
function AbstractMap$1$1(val$outerIter){
  this.val$outerIter2 = val$outerIter;
}

defineClass(109, 1, {}, AbstractMap$1$1);
_.hasNext_0 = function hasNext_5(){
  return this.val$outerIter2.hasNext;
}
;
_.next_1 = function next_6(){
  var entry;
  return entry = $next_3(this.val$outerIter2) , entry.getKey();
}
;
_.remove_0 = function remove_22(){
  $remove_7(this.val$outerIter2);
}
;
var Ljava_util_AbstractMap$1$1_2_classLit = createForClass('java.util', 'AbstractMap/1/1', 109);
function AbstractMap$2(this$0){
  this.this$01 = this$0;
}

defineClass(207, 436, {}, AbstractMap$2);
_.contains_0 = function contains_2(value_0){
  return $containsValue(this.this$01, value_0);
}
;
_.iterator = function iterator_7(){
  var outerIter;
  return outerIter = new AbstractHashMap$EntrySetIterator((new AbstractHashMap$EntrySet(this.this$01)).this$01) , new AbstractMap$2$1(outerIter);
}
;
_.size_1 = function size_6(){
  return $size(this.this$01);
}
;
var Ljava_util_AbstractMap$2_2_classLit = createForClass('java.util', 'AbstractMap/2', 207);
function AbstractMap$2$1(val$outerIter){
  this.val$outerIter2 = val$outerIter;
}

defineClass(133, 1, {}, AbstractMap$2$1);
_.hasNext_0 = function hasNext_6(){
  return this.val$outerIter2.hasNext;
}
;
_.next_1 = function next_7(){
  var entry;
  return entry = $next_3(this.val$outerIter2) , entry.getValue_0();
}
;
_.remove_0 = function remove_23(){
  $remove_7(this.val$outerIter2);
}
;
var Ljava_util_AbstractMap$2$1_2_classLit = createForClass('java.util', 'AbstractMap/2/1', 133);
defineClass(206, 1, $intern_40);
_.equals_0 = function equals_18(other){
  var entry;
  if (!instanceOf(other, 47)) {
    return false;
  }
  entry = castTo(other, 47);
  return equals_25(this.key, entry.getKey()) && equals_25(this.value_0, entry.getValue_0());
}
;
_.getKey = function getKey(){
  return this.key;
}
;
_.getValue_0 = function getValue_13(){
  return this.value_0;
}
;
_.hashCode_1 = function hashCode_21(){
  return hashCode_28(this.key) ^ hashCode_28(this.value_0);
}
;
_.setValue = function setValue(value_0){
  var oldValue;
  oldValue = this.value_0;
  this.value_0 = value_0;
  return oldValue;
}
;
_.toString_0 = function toString_26(){
  return this.key + '=' + this.value_0;
}
;
var Ljava_util_AbstractMap$AbstractEntry_2_classLit = createForClass('java.util', 'AbstractMap/AbstractEntry', 206);
function AbstractMap$SimpleEntry(key, value_0){
  this.key = key;
  this.value_0 = value_0;
}

defineClass(131, 206, $intern_40, AbstractMap$SimpleEntry);
var Ljava_util_AbstractMap$SimpleEntry_2_classLit = createForClass('java.util', 'AbstractMap/SimpleEntry', 131);
defineClass(443, 1, $intern_40);
_.equals_0 = function equals_19(other){
  var entry;
  if (!instanceOf(other, 47)) {
    return false;
  }
  entry = castTo(other, 47);
  return equals_25(this.val$entry2.value[0], entry.getKey()) && equals_25($getValue_1(this), entry.getValue_0());
}
;
_.hashCode_1 = function hashCode_22(){
  return hashCode_28(this.val$entry2.value[0]) ^ hashCode_28($getValue_1(this));
}
;
_.toString_0 = function toString_27(){
  return this.val$entry2.value[0] + '=' + $getValue_1(this);
}
;
var Ljava_util_AbstractMapEntry_2_classLit = createForClass('java.util', 'AbstractMapEntry', 443);
defineClass(444, 442, $intern_39);
_.add_1 = function add_11(index_0, element){
  var iter;
  iter = this.listIterator_0(index_0);
  iter.add_2(element);
}
;
_.get_1 = function get_5(index_0){
  var iter;
  iter = this.listIterator_0(index_0);
  try {
    return iter.next_1();
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 46)) {
      throw toJs(new IndexOutOfBoundsException_0("Can't get element " + index_0));
    }
     else 
      throw toJs($e0);
  }
}
;
_.iterator = function iterator_8(){
  return this.listIterator_0(0);
}
;
_.remove_3 = function remove_24(index_0){
  var iter, old;
  iter = this.listIterator_0(index_0);
  try {
    old = iter.next_1();
    iter.remove_0();
    return old;
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 46)) {
      throw toJs(new IndexOutOfBoundsException_0("Can't remove element " + index_0));
    }
     else 
      throw toJs($e0);
  }
}
;
var Ljava_util_AbstractSequentialList_2_classLit = createForClass('java.util', 'AbstractSequentialList', 444);
function $add_5(this$static, index_0, o){
  checkCriticalPositionIndex(index_0, this$static.array.length);
  insertTo(this$static.array, index_0, o);
}

function $add_6(this$static, o){
  push_1(this$static.array, o);
  return true;
}

function $get_2(this$static, index_0){
  checkCriticalElementIndex(index_0, this$static.array.length);
  return this$static.array[index_0];
}

function $indexOf_3(this$static, o, index_0){
  for (; index_0 < this$static.array.length; ++index_0) {
    if (equals_25(o, this$static.array[index_0])) {
      return index_0;
    }
  }
  return -1;
}

function $remove_9(this$static, index_0){
  var previous;
  previous = (checkCriticalElementIndex(index_0, this$static.array.length) , this$static.array[index_0]);
  removeFrom(this$static.array, index_0);
  return previous;
}

function $remove_10(this$static, o){
  var i;
  i = $indexOf_3(this$static, o, 0);
  if (i == -1) {
    return false;
  }
  checkCriticalElementIndex(i, this$static.array.length);
  removeFrom(this$static.array, i);
  return true;
}

function $set(this$static, index_0, o){
  var previous;
  previous = (checkCriticalElementIndex(index_0, this$static.array.length) , this$static.array[index_0]);
  this$static.array[index_0] = o;
  return previous;
}

function $toArray(this$static, out){
  var i, size_0;
  size_0 = this$static.array.length;
  out.length < size_0 && (out = stampJavaTypeInfo_0(new Array(size_0), out));
  for (i = 0; i < size_0; ++i) {
    setCheck(out, i, this$static.array[i]);
  }
  out.length > size_0 && setCheck(out, size_0, null);
  return out;
}

function ArrayList(){
  this.array = initUnidimensionalArray(Ljava_lang_Object_2_classLit, $intern_2, 1, 0, 5, 1);
}

defineClass(37, 442, $intern_41, ArrayList);
_.add_1 = function add_12(index_0, o){
  $add_5(this, index_0, o);
}
;
_.add_0 = function add_13(o){
  return $add_6(this, o);
}
;
_.contains_0 = function contains_3(o){
  return $indexOf_3(this, o, 0) != -1;
}
;
_.get_1 = function get_6(index_0){
  return $get_2(this, index_0);
}
;
_.isEmpty_0 = function isEmpty_1(){
  return this.array.length == 0;
}
;
_.iterator = function iterator_9(){
  return new ArrayList$1(this);
}
;
_.remove_3 = function remove_25(index_0){
  return $remove_9(this, index_0);
}
;
_.remove_1 = function remove_26(o){
  return $remove_10(this, o);
}
;
_.size_1 = function size_7(){
  return this.array.length;
}
;
var Ljava_util_ArrayList_2_classLit = createForClass('java.util', 'ArrayList', 37);
function $next_4(this$static){
  checkCriticalElement(this$static.i < this$static.this$01.array.length);
  this$static.last = this$static.i++;
  return this$static.this$01.array[this$static.last];
}

function ArrayList$1(this$0){
  this.this$01 = this$0;
}

defineClass(79, 1, {}, ArrayList$1);
_.hasNext_0 = function hasNext_7(){
  return this.i < this.this$01.array.length;
}
;
_.next_1 = function next_8(){
  return $next_4(this);
}
;
_.remove_0 = function remove_27(){
  checkCriticalState(this.last != -1);
  $remove_9(this.this$01, this.i = this.last);
  this.last = -1;
}
;
_.i = 0;
_.last = -1;
var Ljava_util_ArrayList$1_2_classLit = createForClass('java.util', 'ArrayList/1', 79);
function Arrays$ArrayList(array){
  checkCriticalNotNull(array);
  this.array = array;
}

defineClass(298, 442, $intern_41, Arrays$ArrayList);
_.contains_0 = function contains_4(o){
  return $indexOf_2(this, o) != -1;
}
;
_.get_1 = function get_7(index_0){
  return checkCriticalElementIndex(index_0, this.array.length) , this.array[index_0];
}
;
_.size_1 = function size_8(){
  return this.array.length;
}
;
var Ljava_util_Arrays$ArrayList_2_classLit = createForClass('java.util', 'Arrays/ArrayList', 298);
function $clinit_Collections(){
  $clinit_Collections = emptyMethod;
  EMPTY_LIST = new Collections$EmptyList;
}

function hashCode_23(collection){
  $clinit_Collections();
  var e, e$iterator, hashCode;
  hashCode = 0;
  for (e$iterator = collection.iterator(); e$iterator.hasNext_0();) {
    e = e$iterator.next_1();
    hashCode = hashCode + (e != null?hashCode__I__devirtual$(e):0);
    hashCode = hashCode | 0;
  }
  return hashCode;
}

function hashCode_24(list){
  $clinit_Collections();
  var e, e$iterator, hashCode;
  hashCode = 1;
  for (e$iterator = list.iterator(); e$iterator.hasNext_0();) {
    e = e$iterator.next_1();
    hashCode = 31 * hashCode + (e != null?hashCode__I__devirtual$(e):0);
    hashCode = hashCode | 0;
  }
  return hashCode;
}

var EMPTY_LIST;
function Collections$EmptyList(){
}

defineClass(287, 442, $intern_41, Collections$EmptyList);
_.contains_0 = function contains_5(object){
  return false;
}
;
_.get_1 = function get_8(location_0){
  checkCriticalElementIndex(location_0, 0);
  return null;
}
;
_.iterator = function iterator_10(){
  return $clinit_Collections() , $clinit_Collections$EmptyListIterator() , INSTANCE_6;
}
;
_.listIterator = function listIterator_1(){
  return $clinit_Collections() , $clinit_Collections$EmptyListIterator() , INSTANCE_6;
}
;
_.size_1 = function size_9(){
  return 0;
}
;
var Ljava_util_Collections$EmptyList_2_classLit = createForClass('java.util', 'Collections/EmptyList', 287);
function $clinit_Collections$EmptyListIterator(){
  $clinit_Collections$EmptyListIterator = emptyMethod;
  INSTANCE_6 = new Collections$EmptyListIterator;
}

function Collections$EmptyListIterator(){
}

defineClass(288, 1, {}, Collections$EmptyListIterator);
_.add_2 = function add_14(o){
  throw toJs(new UnsupportedOperationException);
}
;
_.hasNext_0 = function hasNext_8(){
  return false;
}
;
_.hasPrevious = function hasPrevious_0(){
  return false;
}
;
_.next_1 = function next_9(){
  throw toJs(new NoSuchElementException);
}
;
_.previous = function previous_1(){
  throw toJs(new NoSuchElementException);
}
;
_.remove_0 = function remove_28(){
  throw toJs(new IllegalStateException);
}
;
var INSTANCE_6;
var Ljava_util_Collections$EmptyListIterator_2_classLit = createForClass('java.util', 'Collections/EmptyListIterator', 288);
function Collections$SingletonList(element){
  this.element = element;
}

defineClass(145, 442, $intern_41, Collections$SingletonList);
_.contains_0 = function contains_6(item_0){
  return equals_25(this.element, item_0);
}
;
_.get_1 = function get_9(index_0){
  checkCriticalElementIndex(index_0, 1);
  return this.element;
}
;
_.size_1 = function size_10(){
  return 1;
}
;
var Ljava_util_Collections$SingletonList_2_classLit = createForClass('java.util', 'Collections/SingletonList', 145);
defineClass(146, 1, {});
_.add_0 = function add_15(o){
  throw toJs(new UnsupportedOperationException);
}
;
_.isEmpty_0 = function isEmpty_2(){
  return this.coll.isEmpty_0();
}
;
_.iterator = function iterator_11(){
  return new Collections$UnmodifiableCollectionIterator(this.coll.iterator());
}
;
_.remove_1 = function remove_29(o){
  throw toJs(new UnsupportedOperationException);
}
;
_.size_1 = function size_11(){
  return this.coll.size_1();
}
;
_.toString_0 = function toString_28(){
  return this.coll.toString_0();
}
;
var Ljava_util_Collections$UnmodifiableCollection_2_classLit = createForClass('java.util', 'Collections/UnmodifiableCollection', 146);
function $remove_11(){
  throw toJs(new UnsupportedOperationException);
}

function Collections$UnmodifiableCollectionIterator(it){
  this.it = it;
}

defineClass(147, 1, {}, Collections$UnmodifiableCollectionIterator);
_.hasNext_0 = function hasNext_9(){
  return this.it.hasNext_0();
}
;
_.next_1 = function next_10(){
  return this.it.next_1();
}
;
_.remove_0 = function remove_30(){
  $remove_11();
}
;
var Ljava_util_Collections$UnmodifiableCollectionIterator_2_classLit = createForClass('java.util', 'Collections/UnmodifiableCollectionIterator', 147);
defineClass(289, 146, $intern_39);
_.equals_0 = function equals_20(o){
  return $equals_3(this.list, o);
}
;
_.get_1 = function get_10(index_0){
  return $get_2(this.list, index_0);
}
;
_.hashCode_1 = function hashCode_25(){
  return hashCode_24(this.list);
}
;
_.isEmpty_0 = function isEmpty_3(){
  return this.list.array.length == 0;
}
;
_.listIterator = function listIterator_2(){
  return new Collections$UnmodifiableListIterator(new AbstractList$ListIteratorImpl(this.list, 0));
}
;
_.listIterator_0 = function listIterator_3(from){
  return new Collections$UnmodifiableListIterator(new AbstractList$ListIteratorImpl(this.list, from));
}
;
var Ljava_util_Collections$UnmodifiableList_2_classLit = createForClass('java.util', 'Collections/UnmodifiableList', 289);
function Collections$UnmodifiableListIterator(lit){
  Collections$UnmodifiableCollectionIterator.call(this, lit);
  this.lit = lit;
}

defineClass(148, 147, {}, Collections$UnmodifiableListIterator);
_.remove_0 = function remove_31(){
  $remove_11();
}
;
_.add_2 = function add_16(o){
  throw toJs(new UnsupportedOperationException);
}
;
_.hasPrevious = function hasPrevious_1(){
  return this.lit.i > 0;
}
;
_.previous = function previous_2(){
  return $previous(this.lit);
}
;
var Ljava_util_Collections$UnmodifiableListIterator_2_classLit = createForClass('java.util', 'Collections/UnmodifiableListIterator', 148);
function Collections$UnmodifiableRandomAccessList(list){
  this.coll = list;
  this.list = list;
}

defineClass(290, 289, $intern_39, Collections$UnmodifiableRandomAccessList);
var Ljava_util_Collections$UnmodifiableRandomAccessList_2_classLit = createForClass('java.util', 'Collections/UnmodifiableRandomAccessList', 290);
function Collections$UnmodifiableSet(set_0){
  this.coll = set_0;
}

defineClass(291, 146, $intern_38, Collections$UnmodifiableSet);
_.equals_0 = function equals_21(o){
  return equals_Ljava_lang_Object__Z__devirtual$(this.coll, o);
}
;
_.hashCode_1 = function hashCode_26(){
  return hashCode__I__devirtual$(this.coll);
}
;
var Ljava_util_Collections$UnmodifiableSet_2_classLit = createForClass('java.util', 'Collections/UnmodifiableSet', 291);
function ConcurrentModificationException(){
  RuntimeException.call(this);
}

defineClass(345, 7, $intern_3, ConcurrentModificationException);
var Ljava_util_ConcurrentModificationException_2_classLit = createForClass('java.util', 'ConcurrentModificationException', 345);
function HashMap(){
  AbstractHashMap.call(this);
}

defineClass(35, 130, {3:1, 59:1}, HashMap);
_.equals_1 = function equals_22(value1, value2){
  return maskUndefined(value1) === maskUndefined(value2) || value1 != null && equals_Ljava_lang_Object__Z__devirtual$(value1, value2);
}
;
_.getHashCode = function getHashCode(key){
  var hashCode;
  if (key == null) {
    return 0;
  }
  hashCode = hashCode__I__devirtual$(key);
  return hashCode | 0;
}
;
var Ljava_util_HashMap_2_classLit = createForClass('java.util', 'HashMap', 35);
function $add_7(this$static, o){
  var old;
  old = $put_1(this$static.map_0, o, this$static);
  return old == null;
}

function $contains_0(this$static, o){
  return $containsKey(this$static.map_0, o);
}

function $remove_12(this$static, o){
  return $remove_6(this$static.map_0, o) != null;
}

function HashSet(){
  this.map_0 = new HashMap;
}

defineClass(43, 437, {3:1, 90:1}, HashSet);
_.add_0 = function add_17(o){
  return $add_7(this, o);
}
;
_.contains_0 = function contains_7(o){
  return $contains_0(this, o);
}
;
_.isEmpty_0 = function isEmpty_4(){
  return $size(this.map_0) == 0;
}
;
_.iterator = function iterator_12(){
  var outerIter;
  return outerIter = new AbstractHashMap$EntrySetIterator((new AbstractHashMap$EntrySet((new AbstractMap$1(this.map_0)).this$01)).this$01) , new AbstractMap$1$1(outerIter);
}
;
_.remove_1 = function remove_32(o){
  return $remove_12(this, o);
}
;
_.size_1 = function size_12(){
  return $size(this.map_0);
}
;
var Ljava_util_HashSet_2_classLit = createForClass('java.util', 'HashSet', 43);
function IdentityHashMap(){
  AbstractHashMap.call(this);
}

defineClass(344, 130, {3:1, 59:1}, IdentityHashMap);
_.equals_0 = function equals_23(obj){
  var entry, entry$iterator, otherKey, otherMap, otherValue;
  if (obj === this) {
    return true;
  }
  if (!instanceOf(obj, 59)) {
    return false;
  }
  otherMap = castTo(obj, 59);
  if (this.hashCodeMap.size_0 + this.stringMap.size_0 != otherMap.size_1()) {
    return false;
  }
  for (entry$iterator = new AbstractHashMap$EntrySetIterator(otherMap.entrySet().this$01); entry$iterator.hasNext;) {
    entry = $next_3(entry$iterator);
    otherKey = entry.getKey();
    otherValue = entry.getValue_0();
    if (!(instanceOfString(otherKey)?$hasStringValue(this, otherKey):!!$getEntry(this.hashCodeMap, otherKey))) {
      return false;
    }
    if (maskUndefined(otherValue) !== maskUndefined(instanceOfString(otherKey)?$getStringValue(this, otherKey):getEntryValueOrNull($getEntry(this.hashCodeMap, otherKey)))) {
      return false;
    }
  }
  return true;
}
;
_.equals_1 = function equals_24(value1, value2){
  return maskUndefined(value1) === maskUndefined(value2);
}
;
_.getHashCode = function getHashCode_0(key){
  return getIdentityHashCode(key);
}
;
_.hashCode_1 = function hashCode_27(){
  var entry, entry$iterator, hashCode;
  hashCode = 0;
  for (entry$iterator = new AbstractHashMap$EntrySetIterator((new AbstractHashMap$EntrySet(this)).this$01); entry$iterator.hasNext;) {
    entry = $next_3(entry$iterator);
    hashCode += getIdentityHashCode(entry.getKey());
    hashCode += getIdentityHashCode(entry.getValue_0());
  }
  return hashCode;
}
;
var Ljava_util_IdentityHashMap_2_classLit = createForClass('java.util', 'IdentityHashMap', 344);
function $findEntryInChain(this$static, key, chain){
  var entry, entry$array, entry$index, entry$max;
  for (entry$array = chain , entry$index = 0 , entry$max = entry$array.length; entry$index < entry$max; ++entry$index) {
    entry = entry$array[entry$index];
    if (this$static.host.equals_1(key, entry.getKey())) {
      return entry;
    }
  }
  return null;
}

function $getChainOrEmpty(this$static, hashCode){
  var chain;
  chain = this$static.backingMap.get(hashCode);
  return chain == null?initUnidimensionalArray(Ljava_lang_Object_2_classLit, $intern_2, 1, 0, 5, 1):chain;
}

function $getEntry(this$static, key){
  return $findEntryInChain(this$static, key, $getChainOrEmpty(this$static, this$static.host.getHashCode(key)));
}

function $put_2(this$static, key, value_0){
  var chain, chain0, entry, hashCode;
  hashCode = this$static.host.getHashCode(key);
  chain0 = (chain = this$static.backingMap.get(hashCode) , chain == null?initUnidimensionalArray(Ljava_lang_Object_2_classLit, $intern_2, 1, 0, 5, 1):chain);
  if (chain0.length == 0) {
    this$static.backingMap.set(hashCode, chain0);
  }
   else {
    entry = $findEntryInChain(this$static, key, chain0);
    if (entry) {
      return entry.setValue(value_0);
    }
  }
  setCheck(chain0, chain0.length, new AbstractMap$SimpleEntry(key, value_0));
  ++this$static.size_0;
  ++this$static.host.modCount;
  return null;
}

function $remove_13(this$static, key){
  var chain, chain0, entry, hashCode, i;
  hashCode = this$static.host.getHashCode(key);
  chain0 = (chain = this$static.backingMap.get(hashCode) , chain == null?initUnidimensionalArray(Ljava_lang_Object_2_classLit, $intern_2, 1, 0, 5, 1):chain);
  for (i = 0; i < chain0.length; i++) {
    entry = chain0[i];
    if (this$static.host.equals_1(key, entry.getKey())) {
      if (chain0.length == 1) {
        chain0.length = 0;
        $delete_0(this$static.backingMap, hashCode);
      }
       else {
        chain0.splice(i, 1);
      }
      --this$static.size_0;
      ++this$static.host.modCount;
      return entry.getValue_0();
    }
  }
  return null;
}

function InternalHashCodeMap(host){
  this.backingMap = newJsMap();
  this.host = host;
}

defineClass(292, 1, {}, InternalHashCodeMap);
_.iterator = function iterator_13(){
  return new InternalHashCodeMap$1(this);
}
;
_.size_0 = 0;
var Ljava_util_InternalHashCodeMap_2_classLit = createForClass('java.util', 'InternalHashCodeMap', 292);
function InternalHashCodeMap$1(this$0){
  this.this$01 = this$0;
  this.chains = this.this$01.backingMap.entries();
  this.chain = initUnidimensionalArray(Ljava_lang_Object_2_classLit, $intern_2, 1, 0, 5, 1);
}

defineClass(151, 1, {}, InternalHashCodeMap$1);
_.next_1 = function next_11(){
  return this.lastEntry = this.chain[this.itemIndex++] , this.lastEntry;
}
;
_.hasNext_0 = function hasNext_10(){
  var current;
  if (this.itemIndex < this.chain.length) {
    return true;
  }
  current = this.chains.next();
  if (!current.done) {
    this.chain = current.value[1];
    this.itemIndex = 0;
    return true;
  }
  return false;
}
;
_.remove_0 = function remove_33(){
  $remove_13(this.this$01, this.lastEntry.getKey());
  this.itemIndex != 0 && --this.itemIndex;
}
;
_.itemIndex = 0;
_.lastEntry = null;
var Ljava_util_InternalHashCodeMap$1_2_classLit = createForClass('java.util', 'InternalHashCodeMap/1', 151);
function $delete_0(this$static, key){
  var fn;
  fn = this$static['delete'];
  fn.call(this$static, key);
}

function $delete_1(this$static, key){
  var fn;
  fn = this$static['delete'];
  fn.call(this$static, key);
}

function $clinit_InternalJsMapFactory(){
  $clinit_InternalJsMapFactory = emptyMethod;
  jsMapCtor = getJsMapConstructor();
}

function canHandleObjectCreateAndProto(){
  if (!Object.create || !Object.getOwnPropertyNames) {
    return false;
  }
  var protoField = '__proto__';
  var map_0 = Object.create(null);
  if (map_0[protoField] !== undefined) {
    return false;
  }
  var keys_0 = Object.getOwnPropertyNames(map_0);
  if (keys_0.length != 0) {
    return false;
  }
  map_0[protoField] = 42;
  if (map_0[protoField] !== 42) {
    return false;
  }
  if (Object.getOwnPropertyNames(map_0).length == 0) {
    return false;
  }
  return true;
}

function getJsMapConstructor(){
  function isCorrectIterationProtocol(){
    try {
      return (new Map).entries().next().done;
    }
     catch (e) {
      return false;
    }
  }

  if (typeof Map === 'function' && Map.prototype.entries && isCorrectIterationProtocol()) {
    return Map;
  }
   else {
    return getJsMapPolyFill();
  }
}

function getJsMapPolyFill(){
  function Stringmap(){
    this.obj = this.createObject();
  }

  ;
  Stringmap.prototype.createObject = function(key){
    return Object.create(null);
  }
  ;
  Stringmap.prototype.get = function(key){
    return this.obj[key];
  }
  ;
  Stringmap.prototype.set = function(key, value_0){
    this.obj[key] = value_0;
  }
  ;
  Stringmap.prototype['delete'] = function(key){
    delete this.obj[key];
  }
  ;
  Stringmap.prototype.keys = function(){
    return Object.getOwnPropertyNames(this.obj);
  }
  ;
  Stringmap.prototype.entries = function(){
    var keys_0 = this.keys();
    var map_0 = this;
    var nextIndex = 0;
    return {next:function(){
      if (nextIndex >= keys_0.length)
        return {done:true};
      var key = keys_0[nextIndex++];
      return {value:[key, map_0.get(key)], done:false};
    }
    };
  }
  ;
  if (!canHandleObjectCreateAndProto()) {
    Stringmap.prototype.createObject = function(){
      return {};
    }
    ;
    Stringmap.prototype.get = function(key){
      return this.obj[':' + key];
    }
    ;
    Stringmap.prototype.set = function(key, value_0){
      this.obj[':' + key] = value_0;
    }
    ;
    Stringmap.prototype['delete'] = function(key){
      delete this.obj[':' + key];
    }
    ;
    Stringmap.prototype.keys = function(){
      var result = [];
      for (var key in this.obj) {
        key.charCodeAt(0) == 58 && result.push(key.substring(1));
      }
      return result;
    }
    ;
  }
  return Stringmap;
}

function newJsMap(){
  $clinit_InternalJsMapFactory();
  return new jsMapCtor;
}

var jsMapCtor;
function $contains_1(this$static, key){
  return !(this$static.backingMap.get(key) === undefined);
}

function $get_3(this$static, key){
  return this$static.backingMap.get(key);
}

function $put_3(this$static, key, value_0){
  var oldValue;
  oldValue = this$static.backingMap.get(key);
  this$static.backingMap.set(key, value_0 === undefined?null:value_0);
  if (oldValue === undefined) {
    ++this$static.size_0;
    ++this$static.host.modCount;
  }
   else {
    ++this$static.valueMod;
  }
  return oldValue;
}

function $remove_14(this$static, key){
  var value_0;
  value_0 = this$static.backingMap.get(key);
  if (value_0 === undefined) {
    ++this$static.valueMod;
  }
   else {
    $delete_1(this$static.backingMap, key);
    --this$static.size_0;
    ++this$static.host.modCount;
  }
  return value_0;
}

function InternalStringMap(host){
  this.backingMap = newJsMap();
  this.host = host;
}

defineClass(293, 1, {}, InternalStringMap);
_.iterator = function iterator_14(){
  return new InternalStringMap$1(this);
}
;
_.size_0 = 0;
_.valueMod = 0;
var Ljava_util_InternalStringMap_2_classLit = createForClass('java.util', 'InternalStringMap', 293);
function InternalStringMap$1(this$0){
  this.this$01 = this$0;
  this.entries_0 = this.this$01.backingMap.entries();
  this.current = this.entries_0.next();
}

defineClass(152, 1, {}, InternalStringMap$1);
_.next_1 = function next_12(){
  return this.last = this.current , this.current = this.entries_0.next() , new InternalStringMap$2(this.this$01, this.last, this.this$01.valueMod);
}
;
_.hasNext_0 = function hasNext_11(){
  return !this.current.done;
}
;
_.remove_0 = function remove_34(){
  $remove_14(this.this$01, this.last.value[0]);
}
;
var Ljava_util_InternalStringMap$1_2_classLit = createForClass('java.util', 'InternalStringMap/1', 152);
function $getValue_1(this$static){
  if (this$static.this$01.valueMod != this$static.val$lastValueMod3) {
    return $get_3(this$static.this$01, this$static.val$entry2.value[0]);
  }
  return this$static.val$entry2.value[1];
}

function InternalStringMap$2(this$0, val$entry, val$lastValueMod){
  this.this$01 = this$0;
  this.val$entry2 = val$entry;
  this.val$lastValueMod3 = val$lastValueMod;
}

defineClass(294, 443, $intern_40, InternalStringMap$2);
_.getKey = function getKey_0(){
  return this.val$entry2.value[0];
}
;
_.getValue_0 = function getValue_14(){
  return $getValue_1(this);
}
;
_.setValue = function setValue_0(object){
  return $put_3(this.this$01, this.val$entry2.value[0], object);
}
;
_.val$lastValueMod3 = 0;
var Ljava_util_InternalStringMap$2_2_classLit = createForClass('java.util', 'InternalStringMap/2', 294);
function $addNode(this$static, o, prev, next){
  var node;
  node = new LinkedList$Node;
  node.value_0 = o;
  node.prev = prev;
  node.next_0 = next;
  next.prev = prev.next_0 = node;
  ++this$static.size_0;
}

function $removeNode(this$static, node){
  var oldValue;
  oldValue = node.value_0;
  node.next_0.prev = node.prev;
  node.prev.next_0 = node.next_0;
  node.next_0 = node.prev = null;
  node.value_0 = null;
  --this$static.size_0;
  return oldValue;
}

function LinkedList(){
  this.header = new LinkedList$Node;
  this.tail = new LinkedList$Node;
  this.header.next_0 = this.tail;
  this.tail.prev = this.header;
  this.header.prev = this.tail.next_0 = null;
  this.size_0 = 0;
}

defineClass(299, 444, $intern_41, LinkedList);
_.add_0 = function add_18(o){
  $addNode(this, o, this.tail.prev, this.tail);
  return true;
}
;
_.listIterator_0 = function listIterator_4(index_0){
  var i, node;
  checkCriticalPositionIndex(index_0, this.size_0);
  if (index_0 >= this.size_0 >> 1) {
    node = this.tail;
    for (i = this.size_0; i > index_0; --i) {
      node = node.prev;
    }
  }
   else {
    node = this.header.next_0;
    for (i = 0; i < index_0; ++i) {
      node = node.next_0;
    }
  }
  return new LinkedList$ListIteratorImpl(this, index_0, node);
}
;
_.size_1 = function size_13(){
  return this.size_0;
}
;
_.size_0 = 0;
var Ljava_util_LinkedList_2_classLit = createForClass('java.util', 'LinkedList', 299);
function LinkedList$ListIteratorImpl(this$0, index_0, startNode){
  this.this$01 = this$0;
  this.currentNode = startNode;
  this.currentIndex = index_0;
}

defineClass(340, 1, {}, LinkedList$ListIteratorImpl);
_.add_2 = function add_19(o){
  $addNode(this.this$01, o, this.currentNode.prev, this.currentNode);
  ++this.currentIndex;
  this.lastNode = null;
}
;
_.hasNext_0 = function hasNext_12(){
  return this.currentNode != this.this$01.tail;
}
;
_.hasPrevious = function hasPrevious_2(){
  return this.currentNode.prev != this.this$01.header;
}
;
_.next_1 = function next_13(){
  checkCriticalElement(this.currentNode != this.this$01.tail);
  this.lastNode = this.currentNode;
  this.currentNode = this.currentNode.next_0;
  ++this.currentIndex;
  return this.lastNode.value_0;
}
;
_.previous = function previous_3(){
  checkCriticalElement(this.currentNode.prev != this.this$01.header);
  this.lastNode = this.currentNode = this.currentNode.prev;
  --this.currentIndex;
  return this.lastNode.value_0;
}
;
_.remove_0 = function remove_35(){
  var nextNode;
  checkCriticalState(!!this.lastNode);
  nextNode = this.lastNode.next_0;
  $removeNode(this.this$01, this.lastNode);
  this.currentNode == this.lastNode?(this.currentNode = nextNode):--this.currentIndex;
  this.lastNode = null;
}
;
_.currentIndex = 0;
_.lastNode = null;
var Ljava_util_LinkedList$ListIteratorImpl_2_classLit = createForClass('java.util', 'LinkedList/ListIteratorImpl', 340);
function LinkedList$Node(){
}

defineClass(119, 1, {}, LinkedList$Node);
var Ljava_util_LinkedList$Node_2_classLit = createForClass('java.util', 'LinkedList/Node', 119);
function $clinit_Locale(){
  $clinit_Locale = emptyMethod;
  ROOT = new Locale$1;
  defaultLocale = new Locale$4;
}

defineClass(429, 1, {});
var ROOT, defaultLocale;
var Ljava_util_Locale_2_classLit = createForClass('java.util', 'Locale', 429);
function Locale$1(){
}

defineClass(172, 429, {}, Locale$1);
_.toString_0 = function toString_29(){
  return '';
}
;
var Ljava_util_Locale$1_2_classLit = createForClass('java.util', 'Locale/1', 172);
function Locale$4(){
}

defineClass(173, 429, {}, Locale$4);
_.toString_0 = function toString_30(){
  return 'unknown';
}
;
var Ljava_util_Locale$4_2_classLit = createForClass('java.util', 'Locale/4', 173);
function NoSuchElementException(){
  RuntimeException.call(this);
}

defineClass(46, 7, {3:1, 7:1, 6:1, 46:1}, NoSuchElementException);
var Ljava_util_NoSuchElementException_2_classLit = createForClass('java.util', 'NoSuchElementException', 46);
function equals_25(a, b){
  return maskUndefined(a) === maskUndefined(b) || a != null && equals_Ljava_lang_Object__Z__devirtual$(a, b);
}

function hashCode_28(o){
  return o != null?hashCode__I__devirtual$(o):0;
}

function Vector(){
  this.arrayList = new ArrayList;
}

function checkArrayElementIndex(index_0, size_0){
  if (index_0 < 0 || index_0 >= size_0) {
    throw toJs(new ArrayIndexOutOfBoundsException);
  }
}

defineClass(153, 442, $intern_41, Vector);
_.add_1 = function add_20(index_0, o){
  checkArrayElementIndex(index_0, this.arrayList.array.length + 1);
  $add_5(this.arrayList, index_0, o);
}
;
_.add_0 = function add_21(o){
  return $add_6(this.arrayList, o);
}
;
_.contains_0 = function contains_8(elem){
  return $indexOf_3(this.arrayList, elem, 0) != -1;
}
;
_.get_1 = function get_11(index_0){
  checkArrayElementIndex(index_0, this.arrayList.array.length);
  return $get_2(this.arrayList, index_0);
}
;
_.isEmpty_0 = function isEmpty_5(){
  return this.arrayList.array.length == 0;
}
;
_.iterator = function iterator_15(){
  return new ArrayList$1(this.arrayList);
}
;
_.remove_3 = function remove_36(index_0){
  checkArrayElementIndex(index_0, this.arrayList.array.length);
  return $remove_9(this.arrayList, index_0);
}
;
_.size_1 = function size_14(){
  return this.arrayList.array.length;
}
;
_.toString_0 = function toString_31(){
  return $toString_2(this.arrayList);
}
;
var Ljava_util_Vector_2_classLit = createForClass('java.util', 'Vector', 153);
function Stack(){
  Vector.call(this);
}

defineClass(300, 153, $intern_41, Stack);
var Ljava_util_Stack_2_classLit = createForClass('java.util', 'Stack', 300);
function $add_8(this$static, newElement){
  !this$static.builder?(this$static.builder = new StringBuilder_1(this$static.prefix)):$append_4(this$static.builder, this$static.delimiter);
  $append_3(this$static.builder, newElement);
  return this$static;
}

function StringJoiner(prefix, suffix){
  this.delimiter = ', ';
  this.prefix = prefix;
  this.suffix = suffix;
  this.emptyValue = this.prefix + ('' + this.suffix);
}

defineClass(126, 1, {}, StringJoiner);
_.toString_0 = function toString_32(){
  return !this.builder?this.emptyValue:this.suffix.length == 0?this.builder.string:this.builder.string + ('' + this.suffix);
}
;
var Ljava_util_StringJoiner_2_classLit = createForClass('java.util', 'StringJoiner', 126);
function copy(src_0, srcOfs, dest, destOfs, len){
  var batchEnd, batchStart, destArray, end, spliceArgs;
  if (len == 0) {
    return;
  }
  if (src_0 === dest) {
    src_0 = src_0.slice(srcOfs, srcOfs + len);
    srcOfs = 0;
  }
  destArray = dest;
  for (batchStart = srcOfs , end = srcOfs + len; batchStart < end;) {
    batchEnd = $wnd.Math.min(batchStart + 10000, end);
    len = batchEnd - batchStart;
    spliceArgs = src_0.slice(batchStart, batchEnd);
    spliceArgs.splice(0, 0, destOfs, len);
    Array.prototype.splice.apply(destArray, spliceArgs);
    batchStart = batchEnd;
    destOfs += len;
  }
}

function insertTo(array, index_0, value_0){
  array.splice(index_0, 0, value_0);
}

function push_1(array, o){
  array.push(o);
}

function removeFrom(array, index_0){
  array.splice(index_0, 1);
}

defineClass(487, 1, {});
function stampJavaTypeInfo_0(array, referenceType){
  return getElementTypeCategory(referenceType) != 10 && stampJavaTypeInfo(getClass__Ljava_lang_Class___devirtual$(referenceType), referenceType.castableTypeMap, referenceType.__elementTypeId$, getElementTypeCategory(referenceType), array) , array;
}

function getIdentityHashCode(o){
  switch (typeof(o)) {
    case 'string':
      return $hashCode_1(o);
    case 'number':
      return $hashCode_0(o);
    case 'boolean':
      return $hashCode(o);
    default:return o == null?0:getObjectIdentityHashCode(o);
  }
}

function getObjectIdentityHashCode(o){
  return o.$H || (o.$H = ++nextHash);
}

var nextHash = 0;
function checkCriticalArgument(expression, errorMessage){
  if (!expression) {
    throw toJs(new IllegalArgumentException_0(errorMessage));
  }
}

function checkCriticalArrayType(expression){
  if (!expression) {
    throw toJs(new ArrayStoreException);
  }
}

function checkCriticalArrayType_0(expression, errorMessage){
  if (!expression) {
    throw toJs(new ArrayStoreException_0(errorMessage));
  }
}

function checkCriticalConcurrentModification(currentModCount, recordedModCount){
  if (currentModCount != recordedModCount) {
    throw toJs(new ConcurrentModificationException);
  }
}

function checkCriticalElement(expression){
  if (!expression) {
    throw toJs(new NoSuchElementException);
  }
}

function checkCriticalElementIndex(index_0, size_0){
  if (index_0 < 0 || index_0 >= size_0) {
    throw toJs(new IndexOutOfBoundsException_0('Index: ' + index_0 + ', Size: ' + size_0));
  }
}

function checkCriticalNotNull(reference){
  if (reference == null) {
    throw toJs(new NullPointerException);
  }
  return reference;
}

function checkCriticalNotNull_0(reference, errorMessage){
  if (reference == null) {
    throw toJs(new NullPointerException_0(errorMessage));
  }
}

function checkCriticalPositionIndex(index_0, size_0){
  if (index_0 < 0 || index_0 > size_0) {
    throw toJs(new IndexOutOfBoundsException_0('Index: ' + index_0 + ', Size: ' + size_0));
  }
}

function checkCriticalPositionIndexes(start_0, end, size_0){
  if (start_0 < 0 || end > size_0) {
    throw toJs(new IndexOutOfBoundsException_0('fromIndex: ' + start_0 + ', toIndex: ' + end + ', size: ' + size_0));
  }
  if (start_0 > end) {
    throw toJs(new IllegalArgumentException_0('fromIndex: ' + start_0 + ' > toIndex: ' + end));
  }
}

function checkCriticalState(expression){
  if (!expression) {
    throw toJs(new IllegalStateException);
  }
}

function checkCriticalState_0(expression){
  if (!expression) {
    throw toJs(new IllegalStateException_0("Can't overwrite cause"));
  }
}

function checkCriticalStringBounds(start_0, end, length_0){
  if (start_0 < 0 || end > length_0 || end < start_0) {
    throw toJs(new StringIndexOutOfBoundsException('fromIndex: ' + start_0 + ', toIndex: ' + end + ', length: ' + length_0));
  }
}

function checkCriticalStringElementIndex(index_0, size_0){
  if (index_0 < 0 || index_0 >= size_0) {
    throw toJs(new StringIndexOutOfBoundsException('Index: ' + index_0 + ', Size: ' + size_0));
  }
}

function checkCriticalType(expression){
  if (!expression) {
    throw toJs(new ClassCastException);
  }
}

defineClass(479, 1, {});
function fromBits_0(lowBits, highBits){
  var highBitsLong, lowBitsLong;
  lowBitsLong = and_0(lowBits, $intern_36);
  highBitsLong = shl_0(highBits, 32);
  return or_0(highBitsLong, lowBitsLong);
}

var C_classLit = createForPrimitive('char', 'C');
var I_classLit = createForPrimitive('int', 'I');
var J_classLit = createForPrimitive('long', 'J');
var D_classLit = createForPrimitive('double', 'D');
var Lcom_google_gwt_user_client_rpc_XsrfToken_2_classLit = createForClass('com.google.gwt.user.client.rpc', 'XsrfToken', null);
var $entry = ($clinit_Impl() , entry_0);
var gwtOnLoad = gwtOnLoad = gwtOnLoad_0;
addInitFunctions(init);
setGwtProperty('permProps', [[['locale', 'default'], ['user.agent', 'safari']]]);
$sendStats('moduleStartup', 'moduleEvalEnd');
gwtOnLoad(__gwtModuleFunction.__errFn, __gwtModuleFunction.__moduleName, __gwtModuleFunction.__moduleBase, __gwtModuleFunction.__softPermutationId,__gwtModuleFunction.__computePropValue);
$sendStats('moduleStartup', 'end');
$gwt && $gwt.permProps && __gwtModuleFunction.__moduleStartupDone($gwt.permProps);
//# sourceURL=ipms-0.js

