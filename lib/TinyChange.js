/*
TinyTemplate is licensed under the Apache License 2.0 license
https://github.com/trp-solutions/TinyTemplate/blob/main/LICENSE
*/
'use strict';

var TinyChange = (function(){
	function remove(elem, id = 'clone') {
		elem = findclone(elem,id);
		if(!elem || !elem.parentNode) return;
		elem.parentNode.removeChild(elem);
	}
	function next(elem, id = 'clone') {
		elem = findclone(elem,id);
		if(!elem) return;
		const next = elem.nextElementSibling;
		if(!next || next.dataset[id] === undefined) return;
		swap(elem,next);
	}
	function prev(elem, id = 'clone') {
		elem = findclone(elem,id);
		if(!elem) return;
		const prev = elem.previousElementSibling;
		if(!prev || prev.dataset[id] === undefined) return;
		swap(prev,elem);
	}
	function swap(first, second){
		const second_parent = second.parentNode;
		const following = second.nextSibling;
		first.parentNode.insertBefore(second, first);
		if(following) second_parent.insertBefore(first, following);
		else second_parent.appendChild(first);
	}
	function findclone(elem, id) {
		while(elem) {
			if(elem.dataset && elem.dataset[id] !== undefined) {
				return elem;
			}
			elem = elem.parentElement;
		}
		return null;
	}

	const exportobj = {
		remove: remove,
		next: next,
		prev: prev,
	};

	return exportobj;
})();
